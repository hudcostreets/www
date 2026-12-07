#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.12"
# dependencies = [
#   "beautifulsoup4==4.13.5",
#   "click==8.2.1",
#   "pillow==11.3.0",
#   "pyyaml==6.0.2",
# ]
# ///
"""
Import hudcostreets.org's Squarespace events and news posts as Markdown, at the same paths.

Writes `content/{events,news}/<slug>.md` (YAML front matter + Markdown body), downloads every image's original bytes
into `originals/squarespace/images/` (recorded in `originals/squarespace/manifest.json`; never committed, to be
DVX-tracked), and writes served copies to `public/images/{events,news}/` (≤1600 px, WebP, metadata stripped,
deduplicated by content). Re-running it picks up new and changed posts; unchanged inputs give byte-identical outputs.

Slugs come from the live sitemap plus the collections' paginated JSON (whose offset paging skips items), and each
item is then fetched on its own (`/<collection>/<slug>?format=json`).
"""
import hashlib
import io
import json
import re
import sys
import time
from datetime import datetime
from functools import partial
from html import unescape
from pathlib import Path
from urllib.parse import unquote, urlparse
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo

import yaml
from bs4 import BeautifulSoup, Comment, NavigableString, Tag
from click import command, option
from PIL import Image, ImageCms, ImageOps

err = partial(print, file=sys.stderr)

SITE = 'https://hudcostreets.org'
COLLECTIONS = ('events', 'news')
TZ = ZoneInfo('America/New_York')
UA = 'hccs-www-import/1 (+https://hudcostreets.org)'
MAX_PX = 1600
WEBP_QUALITY = 80
# Squarespace's stand-in when a post has no image of its own: the HCCS logo.
PLACEHOLDER = re.compile(r'/HCCS_ID_Primary_Hi\.png$')
YOUTUBE_ID = re.compile(r'(?:youtube(?:-nocookie)?\.com/(?:embed/|watch\?v=)|youtu\.be/)([A-Za-z0-9_-]{11})')

ROOT = Path(__file__).resolve().parent.parent
ORIGINALS = ROOT / 'originals' / 'squarespace'
MANIFEST = ORIGINALS / 'manifest.json'


class Fetcher:
    def __init__(self, cache: Path | None, delay: float):
        self.cache = cache
        self.delay = delay
        self.last = 0.0

    def get(self, url: str) -> bytes:
        wait = self.last + self.delay - time.monotonic()
        if wait > 0:
            time.sleep(wait)
        with urlopen(Request(url, headers={'User-Agent': UA}), timeout=60) as r:
            body = r.read()
        self.last = time.monotonic()
        return body

    def json(self, path: str) -> dict:
        """`path` (e.g. `/events/foo`) as Squarespace JSON, cached under `cache` when set."""
        cached = self.cache and self.cache / f'{path.strip("/").replace("/", "__") or "root"}.json'
        if cached and cached.exists():
            return json.loads(cached.read_text())
        sep = '&' if '?' in path else '?'
        data = json.loads(self.get(f'{SITE}{path}{sep}format=json'))
        if cached:
            cached.parent.mkdir(parents=True, exist_ok=True)
            cached.write_text(json.dumps(data))
        return data


def slugs(fetch: Fetcher, collection: str) -> list[str]:
    """Every item slug in `collection`: the sitemap's, plus any the collection's own paging lists."""
    found = set()
    sitemap = fetch.get(f'{SITE}/sitemap.xml').decode()
    for loc in re.findall(r'<loc>([^<]+)</loc>', sitemap):
        m = re.fullmatch(rf'https?://[^/]+/{collection}/([^/?#]+)', loc.strip())
        if m:
            found.add(m.group(1))
    path = f'/{collection}'
    while path:
        page = fetch.json(path)
        for item in page.get('upcoming', []) + page.get('past', []) + page.get('items', []):
            found.add(item['urlId'])
        path = (page.get('pagination') or {}).get('nextPageUrl')
    found.discard('category')
    return sorted(found)


# --- Images ------------------------------------------------------------------------------------------------------


def original_url(url: str) -> str:
    """The original upload for a Squarespace image URL (no `?format=` resize)."""
    u = url.strip()
    if u.startswith('//'):
        u = 'https:' + u
    return u.split('?')[0].replace('http://', 'https://')


class Images:
    """Originals (exact bytes) under `originals/squarespace/images/`; served WebPs under `public/images/<kind>/`."""

    def __init__(self, fetch: Fetcher):
        self.fetch = fetch
        self.manifest: dict[str, dict] = json.loads(MANIFEST.read_text()) if MANIFEST.exists() else {}
        self.served: dict[str, set[str]] = {k: set() for k in COLLECTIONS}
        self.failed: list[str] = []

    def original(self, url: str) -> tuple[Path, bytes] | None:
        p = urlparse(url)
        parts = [unquote(s) for s in p.path.split('/') if s]
        if p.netloc == 'images.squarespace-cdn.com' and len(parts) >= 4 and parts[0] == 'content':
            rel = Path(*parts[-2:])  # <upload id>/<file name>
        else:
            rel = Path(hashlib.sha1(url.encode()).hexdigest()[:16]) / (parts[-1] if parts else 'image')
        path = ORIGINALS / 'images' / rel
        entry = self.manifest.get(url)
        if path.exists() and entry and entry['size'] == path.stat().st_size:
            return path, path.read_bytes()
        try:
            body = self.fetch.get(url)
        except Exception as e:  # a broken image in a post shouldn't stop the import; it's reported
            self.failed.append(f'{url}: {e}')
            return None
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(body)
        self.manifest[url] = {
            'path': str(path.relative_to(ROOT)),
            'size': len(body),
            'md5': hashlib.md5(body).hexdigest(),
        }
        return path, body

    def serve(self, url: str, kind: str) -> str | None:
        """Site path of the served copy of `url`'s image, writing it if needed; None if the image can't be had."""
        url = original_url(url)
        got = self.original(url)
        if not got:
            return None
        path, body = got
        md5 = hashlib.md5(body).hexdigest()
        stem = re.sub(r'[^a-z0-9]+', '-', Path(path.name).stem.lower()).strip('-')[:48] or 'image'
        name = f'{stem}-{md5[:8]}.webp'
        out = ROOT / 'public' / 'images' / kind / name
        if not out.exists():
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(webp(body))
        self.served[kind].add(name)
        return f'/images/{kind}/{name}'

    def save_manifest(self):
        MANIFEST.parent.mkdir(parents=True, exist_ok=True)
        MANIFEST.write_text(json.dumps(dict(sorted(self.manifest.items())), indent=2) + '\n')


def webp(body: bytes) -> bytes:
    """Resized (≤ MAX_PX), upright, sRGB WebP, with no EXIF (GPS), XMP or ICC metadata."""
    im = Image.open(io.BytesIO(body))
    im.seek(0)
    im = ImageOps.exif_transpose(im)
    icc = im.info.get('icc_profile')
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA' if 'transparency' in im.info or im.mode in ('LA', 'PA', 'P') else 'RGB')
    if icc:
        try:
            src = ImageCms.ImageCmsProfile(io.BytesIO(icc))
            im = ImageCms.profileToProfile(im, src, ImageCms.createProfile('sRGB'), outputMode=im.mode)
        except ImageCms.PyCMSError:
            pass  # an unreadable profile: keep the pixels as they are
    if im.mode == 'RGBA' and im.getextrema()[3][0] == 255:
        im = im.convert('RGB')  # opaque after all
    im.thumbnail((MAX_PX, MAX_PX), Image.Resampling.LANCZOS)
    out = io.BytesIO()
    im.save(out, 'WEBP', quality=WEBP_QUALITY, method=6)
    return out.getvalue()


# --- HTML → Markdown -----------------------------------------------------------------------------------------------

LINE_START = re.compile(r'^(\s*)([#>+=|-]|\d+[.)])(?=\s|$)', re.M)


def esc(text: str) -> str:
    """Text as Markdown that renders to exactly that text."""
    text = re.sub(r'([\\`*_\[\]<>~])', r'\\\1', text)
    return re.sub(r'&(?=#?[A-Za-z0-9]+;)', r'\\&', text)


def esc_line_starts(md: str) -> str:
    return LINE_START.sub(lambda m: m.group(1) + (m.group(2)[:-1] + '\\' + m.group(2)[-1] if m.group(2)[0].isdigit() else '\\' + m.group(2)), md)


def wrap(inner: str, mark: str) -> str:
    """`mark` around `inner`, with its edge whitespace moved outside (`** x**` isn't emphasis)."""
    lead, core, trail = re.match(r'^(\s*)(.*?)(\s*)$', inner, re.S).groups()
    return f'{lead}{mark}{core}{mark}{trail}' if core else inner


def load_redirects() -> list[tuple[str, str]]:
    """`public/_redirects` as (from, to) pairs; a `from` ending in `/*` matches everything under it."""
    out = []
    for line in (ROOT / 'public' / '_redirects').read_text().splitlines():
        fields = line.split()
        if len(fields) >= 2 and not line.startswith('#'):
            out.append((fields[0], fields[1]))
    return out


REDIRECTS = load_redirects()


def redirected(path: str) -> str:
    """Where the new site's `_redirects` send a path (one hop), so links skip the redirect."""
    base, sep, rest = path.partition('?') if '?' in path else path.partition('#')
    for src, dst in REDIRECTS:
        if base == src or base.rstrip('/') == src or (src.endswith('/*') and (base == src[:-2] or base.startswith(src[:-1]))):
            return dst + (sep + rest if sep else '')
    return path


# Files Squarespace serves from its CDN (`static1.squarespace.com/static/<site>/t/<id>/…`) that have copies in
# `public/docs/`, by `<id>`. Links to them go to the copy, since the CDN goes away with the Squarespace site.
STATIC_FILES = {
    '67cdea0d08121402f1ed1258': '/docs/abp/los-hudson-chamber.pdf',
}


def site_href(href: str) -> str | None:
    href = href.strip()
    if not href or href.startswith('#') or href.lower().startswith(('javascript:', 'data:', 'vbscript:')):
        return None
    if (m := re.match(r'^https?://static1\.squarespace\.com/static/[^/]+/t/([0-9a-f]+)/', href)) and m[1] in STATIC_FILES:
        return STATIC_FILES[m[1]]
    href = re.sub(r'^https?://(www\.)?hudcostreets\.org(?=/|$)', '', href) or '/'
    if href.startswith('/'):
        href = redirected(href)
    return href.replace(' ', '%20').replace('(', '%28').replace(')', '%29')


def img_url(img: Tag) -> str | None:
    return img.get('data-image') or img.get('data-src') or img.get('src')


def img_alt(img: Tag) -> str:
    alt = (img.get('alt') or '').strip()
    return '' if re.fullmatch(r'[\w ._-]*\.(jpe?g|png|gif|webp|heic)', alt, re.I) else alt  # file names aren't alt text


class Converter:
    def __init__(self, images: Images, kind: str, slug: str):
        self.images = images
        self.kind = kind
        self.slug = slug
        self.warnings: list[str] = []

    def image(self, url: str | None, alt: str = '', caption: str = '', href: str | None = None) -> str | None:
        src = url and not PLACEHOLDER.search(original_url(url)) and self.images.serve(url, self.kind)
        if not src:
            return None
        title = f' "{caption.replace(chr(34), chr(39))}"' if caption else ''
        md = f'![{esc(alt)}]({src}{title})'
        link = href and site_href(href)
        return f'[{md}]({link})' if link and original_url(href) != original_url(url) else md

    def inline(self, node: Tag) -> str:
        out = []
        for c in node.children:
            if isinstance(c, Comment):
                continue
            if isinstance(c, NavigableString):
                out.append(esc(re.sub(r'\s+', ' ', str(c).replace('\xa0', ' '))))
                continue
            name = c.name
            if name in ('strong', 'b'):
                out.append(wrap(self.inline(c), '**'))
            elif name in ('em', 'i'):
                out.append(wrap(self.inline(c), '*'))
            elif name == 'br':
                out.append('\\\n')
            elif name == 'a':
                text = self.inline(c)
                href = site_href(c.get('href') or '')
                lead, core, trail = re.match(r'^(\s*)(.*?)(\s*)$', text, re.S).groups()
                out.append(f'{lead}[{core}]({href}){trail}' if href and core else text)
            elif name == 'img':
                md = self.image(img_url(c), img_alt(c))
                if md:
                    out.append(md)
            elif name == 'code':
                out.append(f'`{c.get_text()}`')
            else:
                out.append(self.inline(c))
        return ''.join(out)

    def para(self, node: Tag) -> str:
        text = self.inline(node)
        text = re.sub(r' *\\\n *', '\\\n', text)
        text = re.sub(r'^(\s|\\\n)+|(\s|\\\n)+$', '', text)
        return esc_line_starts(text)

    def flow(self, node: Tag) -> list[str]:
        """Block-level Markdown for the children of a rich-text container."""
        blocks: list[str] = []
        for c in node.children:
            if isinstance(c, Comment):
                continue
            if isinstance(c, NavigableString):
                if c.strip():
                    blocks.append(esc_line_starts(esc(re.sub(r'\s+', ' ', str(c)).strip())))
                continue
            name = c.name
            if name == 'p':
                text = self.para(c)
                if text:
                    blocks.append(text)
            elif name in ('h1', 'h2', 'h3', 'h4', 'h5', 'h6'):
                text = self.para(c).replace('\\\n', ' ')
                m = re.fullmatch(r'\*\*(.+)\*\*', text)
                if m and '**' not in m.group(1):
                    text = m.group(1)  # headings are bold already
                if text:
                    blocks.append(f'{"#" * max(2, min(int(name[1]), 4))} {text}')
            elif name in ('ul', 'ol'):
                items = self.items(c, 0)
                if items:
                    blocks.append('\n'.join(items))
            elif name == 'blockquote':
                inner = self.flow(c)
                if inner:
                    blocks.append('\n>\n'.join('\n'.join(f'> {line}' if line else '>' for line in b.split('\n')) for b in inner))
            elif name == 'hr':
                blocks.append('---')
            elif name == 'img':
                md = self.image(img_url(c), img_alt(c))
                if md:
                    blocks.append(md)
            elif name in ('script', 'style', 'noscript', 'template', 'button', 'iframe'):
                continue
            else:
                blocks.extend(self.flow(c))
        return blocks

    def items(self, lst: Tag, depth: int) -> list[str]:
        lines = []
        for i, li in enumerate(lst.find_all('li', recursive=False)):
            nested = [c for c in li.find_all(['ul', 'ol'], recursive=False)]
            for n in nested:
                n.extract()
            text = ' '.join(self.para(p) for p in li.find_all('p', recursive=False)) if li.find('p', recursive=False) else self.para(li)
            text = text.replace('\\\n', ' ').strip()
            marker = f'{i + 1}.' if lst.name == 'ol' else '-'
            if text:
                lines.append(f'{"   " * depth}{marker} {text}')
            for n in nested:
                lines.extend(self.items(n, depth + 1))
        return lines

    def block(self, b: Tag) -> list[str]:
        """One Squarespace layout block."""
        kind = b.get('data-sqsp-block') or ''
        classes = b.get('class') or []
        if kind == 'text' or b.select_one('.sqs-html-content'):
            content = b.select_one('.sqs-html-content')
            return self.flow(content) if content else []
        if kind == 'gallery' or 'gallery-block' in classes:
            out = []
            for slide in b.select('.slide'):
                img = slide.find('img')
                if not img:
                    continue
                title = slide.select_one('.image-slide-title')
                md = self.image(img_url(img), img_alt(img), title.get_text(' ', strip=True) if title else '')
                if md:
                    out.append(md)
            return ['\n'.join(out)] if out else []
        if kind.startswith('image') or 'image-block' in classes:
            img = b.find('img')
            if not img:
                return []
            cap = b.find('figcaption')
            a = img.find_parent('a')
            md = self.image(img_url(img), img_alt(img), cap.get_text(' ', strip=True) if cap else '', a.get('href') if a else None)
            return [md] if md else []
        if kind == 'button':
            a = b.find('a')
            href = a and site_href(a.get('href') or '')
            text = a and esc(a.get_text(' ', strip=True))
            return [f'[{text}]({href})'] if href and text else []
        if kind == 'line':
            return ['---']
        if kind == 'code':
            out = []
            for frame in b.find_all('iframe'):
                m = YOUTUBE_ID.search(frame.get('src') or '')
                src = frame.get('src') or ''
                if m:
                    out.append(f'![{esc(frame.get("title") or "YouTube video")}](https://www.youtube.com/watch?v={m.group(1)})')
                elif src.startswith('https://'):
                    # Other embeds (e.g. a Zeffy ticket form) become a link to the page they embed.
                    page = src.replace('/embed/', '/')
                    out.append(f'[{esc(frame.get("title") or urlparse(page).netloc)}]({page})')
                    self.warnings.append(f'{self.kind}/{self.slug}: embed {src} → link {page}')
                else:
                    self.warnings.append(f'{self.kind}/{self.slug}: dropped embed {src}')
            if not out:
                self.warnings.append(f'{self.kind}/{self.slug}: dropped code block')
            return out
        self.warnings.append(f'{self.kind}/{self.slug}: dropped {kind or classes} block')
        return []

    def body(self, html: str) -> str:
        soup = BeautifulSoup(html or '', 'html.parser')
        for t in soup.find_all(['style', 'script', 'noscript', 'template']):
            t.decompose()
        blocks = soup.select('.sqs-block')
        out = [md for b in blocks for md in self.block(b)] if blocks else self.flow(soup)
        # Squarespace bodies often repeat a separator or end on one.
        out = [b for i, b in enumerate(out) if not (b == '---' and (i == 0 or out[i - 1] == '---'))]
        while out and out[-1] == '---':
            out.pop()
        return '\n\n'.join(out)


# --- Items ---------------------------------------------------------------------------------------------------------


def iso(ms) -> str:
    return datetime.fromtimestamp(int(ms) / 1000, TZ).replace(microsecond=0).isoformat()


def plain(html: str) -> str:
    return re.sub(r'\s+', ' ', BeautifulSoup(html or '', 'html.parser').get_text(' ')).replace('\xa0', ' ').strip()


def location(loc: dict | None) -> dict | None:
    if not loc:
        return None
    # Squarespace stores these HTML-escaped ("St. Peter&#39;s").
    name = unescape(loc.get('addressTitle') or '').strip()
    address = ', '.join(unescape(s).strip() for s in (loc.get('addressLine1'), loc.get('addressLine2')) if s and s.strip())
    if not name and not address:
        return None  # Squarespace keeps a map pin even when no place is set
    out = {}
    if name:
        out['name'] = name
    if address:
        out['address'] = address
    lat, lng = loc.get('markerLat') or loc.get('mapLat'), loc.get('markerLng') or loc.get('mapLng')
    if lat and lng:
        out['lat'] = round(float(lat), 6)
        out['lng'] = round(float(lng), 6)
    return out


def front_matter(meta: dict) -> str:
    return yaml.safe_dump(meta, sort_keys=False, allow_unicode=True, width=10_000, default_flow_style=False)


def item_md(item: dict, kind: str, images: Images, warnings: list[str]) -> str:
    conv = Converter(images, kind, item['urlId'])
    meta: dict = {'title': unescape(item['title']).strip()}
    if kind == 'events':
        meta['start'] = iso(item['startDate'])
        meta['end'] = iso(item['endDate'])
        loc = location(item.get('location'))
        if loc:
            meta['location'] = loc
    else:
        meta['date'] = iso(item.get('publishOn') or item['addedOn'])
        author = (item.get('author') or {}).get('displayName')
        if author:
            meta['author'] = author
    asset = item.get('assetUrl') or ''
    if asset and not PLACEHOLDER.search(original_url(asset)):
        src = images.serve(asset, kind)
        if src:
            meta['image'] = src
        else:
            warnings.append(f'{kind}/{item["urlId"]}: image {asset} unavailable')
    for key in ('categories', 'tags'):
        if item.get(key):
            meta[key] = list(item[key])
    excerpt = plain(item.get('excerpt') or '')
    if excerpt:
        meta['excerpt'] = excerpt
    body = conv.body(item.get('body') or '')
    warnings.extend(conv.warnings)
    return f'---\n{front_matter(meta)}---\n\n{body}\n' if body else f'---\n{front_matter(meta)}---\n'


@command()
@option('-c', '--cache', 'cache', is_flag=True, help='Reuse JSON cached in tmp/squarespace/ (offline re-runs); default fetches fresh')
@option('-d', '--delay', type=float, default=0.25, help='Seconds between requests')
@option('-p', '--prune', is_flag=True, help='Delete content files and served images no longer on Squarespace (never originals)')
def main(cache: bool, delay: float, prune: bool):
    fetch = Fetcher(ROOT / 'tmp' / 'squarespace' if cache else None, delay)
    images = Images(fetch)
    warnings: list[str] = []
    try:
        for kind in COLLECTIONS:
            out_dir = ROOT / 'content' / kind
            out_dir.mkdir(parents=True, exist_ok=True)
            names = slugs(fetch, kind)
            written = set()
            for i, slug in enumerate(names):
                item = fetch.json(f'/{kind}/{slug}').get('item')
                if not item:
                    warnings.append(f'{kind}/{slug}: no item JSON')
                    continue
                path = out_dir / f'{item["urlId"]}.md'
                text = item_md(item, kind, images, warnings)
                if not path.exists() or path.read_text() != text:
                    path.write_text(text)
                written.add(path.name)
                err(f'\r{kind}: {i + 1}/{len(names)}', end='')
            err()
            stale_md = sorted(p for p in out_dir.glob('*.md') if p.name not in written)
            stale_img = sorted(p for p in (ROOT / 'public' / 'images' / kind).glob('*.webp') if p.name not in images.served[kind])
            for p in stale_md + stale_img:
                if prune:
                    p.unlink()
                else:
                    warnings.append(f'stale (not on Squarespace; --prune deletes): {p.relative_to(ROOT)}')
            err(f'{kind}: {len(written)} items, {len(images.served[kind])} served images')
    finally:
        images.save_manifest()
    for w in warnings + [f'image failed: {f}' for f in images.failed]:
        err(f'warning: {w}')


if __name__ == '__main__':
    main()
