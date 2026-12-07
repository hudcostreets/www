/**
 * Vite plugin: events and news posts as Markdown (`content/events/*.md`, `content/news/*.md`), compiled at build time.
 *
 * - `virtual:content/events` / `virtual:content/news`: a summary of every item (no bodies), newest first, for the
 *   index pages and the prerender's path list; plus `builtAt`, the build's time.
 * - Importing a `content/**\/*.md` file gives `{ meta, html }`: one small chunk per post, loaded by its page.
 *
 * Raw HTML in the Markdown is escaped rather than passed through, links and images are limited to safe URLs, and a
 * YouTube link written as an image (`![title](https://www.youtube.com/watch?v=…)`) becomes a privacy-enhanced embed
 * built from the validated video ID. People and agents edit these files; none of it can inject markup.
 */
import { readdirSync, readFileSync } from 'node:fs'
import { basename, dirname, join, resolve } from 'node:path'
import { Marked, type Tokens } from 'marked'
import type { Plugin, ViteDevServer } from 'vite'
import { parse as parseYaml } from 'yaml'
import type { ContentPage, EventMeta, EventSummary, NewsMeta, NewsSummary, Place } from '../src/content-types'

const TZ = 'America/New_York'
const COLLECTIONS = ['events', 'news'] as const
type Collection = typeof COLLECTIONS[number]
const VIRTUAL = 'virtual:content/'

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')

/** `href` if it's a site path, an in-page anchor, or an http(s)/mailto/tel URL; null otherwise (e.g. `javascript:`). */
function safeHref(href: string): string | null {
  const h = href.trim()
  if (/^\/(?!\/)/.test(h) || h.startsWith('#')) return h
  return /^(https?:\/\/|mailto:|tel:)/i.test(h) ? h : null
}

/** Images come from the site (`/images/…`) or over https. */
const safeSrc = (src: string) => (/^\/(?!\/)/.test(src) || /^https:\/\//i.test(src) ? src : null)

const youtubeId = (url: string) =>
  url.match(/^https:\/\/(?:www\.)?(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})(?:[?&#].*)?$/)?.[1]

const external = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?hudcostreets\.org(\/|$)/i.test(href)

function linkTag(href: string, inner: string, title?: string | null) {
  const attrs = [`href="${escapeHtml(href)}"`]
  if (title) attrs.push(`title="${escapeHtml(title)}"`)
  if (external(href)) attrs.push('target="_blank" rel="noreferrer"')
  return `<a ${attrs.join(' ')}>${inner}</a>`
}

function imgTag(src: string, alt: string) {
  return `<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" loading="lazy" />`
}

function video(id: string, title: string) {
  const src = `https://www.youtube-nocookie.com/embed/${id}`
  return `<div class="video"><iframe src="${src}" title="${escapeHtml(title || 'YouTube video')}" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`
}

/** An image, or a link around exactly one image: the pieces a figure or gallery is made of. */
function figurePart(token: Tokens.Generic): { image: Tokens.Image, link?: Tokens.Link } | null {
  if (token.type === 'image') return { image: token as Tokens.Image }
  if (token.type === 'link') {
    const inner = (token as Tokens.Link).tokens.filter(t => !(t.type === 'text' && !t.raw.trim()))
    if (inner.length === 1 && inner[0].type === 'image') return { image: inner[0] as Tokens.Image, link: token as Tokens.Link }
  }
  return null
}

function figure({ image, link }: { image: Tokens.Image, link?: Tokens.Link }): string {
  const yt = youtubeId(image.href)
  if (yt) return video(yt, image.text)
  const src = safeSrc(image.href)
  if (!src) return ''
  const img = imgTag(src, image.text)
  const href = link && safeHref(link.href)
  const body = href ? linkTag(href, img) : img
  return `<figure>${body}${image.title ? `<figcaption>${escapeHtml(image.title)}</figcaption>` : ''}</figure>`
}

const markdown = new Marked({ gfm: true, breaks: false })
markdown.use({
  renderer: {
    html({ text }) {
      return escapeHtml(text)
    },
    link({ href, title, tokens }) {
      const inner = this.parser.parseInline(tokens)
      const safe = safeHref(href)
      return safe ? linkTag(safe, inner, title) : inner
    },
    image({ href, text }) {
      // Inside running text: an image or, for a video, a link to it. Standalone ones are figures (see `paragraph`).
      const yt = youtubeId(href)
      if (yt) return linkTag(`https://www.youtube.com/watch?v=${yt}`, escapeHtml(text || 'Watch on YouTube'))
      const src = safeSrc(href)
      return src ? imgTag(src, text) : escapeHtml(text)
    },
    paragraph({ tokens }) {
      const parts = tokens.filter(t => !(t.type === 'text' && !t.raw.trim()) && t.type !== 'br')
      const figures = parts.map(figurePart)
      if (parts.length && figures.every(f => f)) {
        const html = figures.map(f => figure(f!)).join('')
        return figures.length > 1 ? `<div class="gallery">${html}</div>\n` : `${html}\n`
      }
      return `<p>${this.parser.parseInline(tokens)}</p>\n`
    },
  },
})

export function renderMarkdown(md: string): string {
  return markdown.parse(md, { async: false })
}

function splitFrontMatter(text: string, file: string): { data: Record<string, unknown>, body: string } {
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/)
  if (!m) throw new Error(`${file}: missing front matter`)
  return { data: (parseYaml(m[1]) ?? {}) as Record<string, unknown>, body: m[2] }
}

/** New York wall-clock parts of an instant. */
function parts(iso: string, opts: Intl.DateTimeFormatOptions): Record<string, string> {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: TZ, ...opts })
  return Object.fromEntries(fmt.formatToParts(new Date(iso)).map(p => [p.type, p.value]))
}

function clock(iso: string) {
  const p = parts(iso, { hour: 'numeric', minute: '2-digit', hour12: true })
  return { hm: p.minute === '00' ? p.hour : `${p.hour}:${p.minute}`, period: p.dayPeriod.toUpperCase() }
}

const longDate = (iso: string) => {
  const p = parts(iso, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  return { weekday: p.weekday, monthDay: `${p.month} ${p.day}`, year: p.year }
}

function when(start: string, end: string): { date: string, time: string } {
  const a = longDate(start)
  const b = longDate(end)
  const ca = clock(start)
  const cb = clock(end)
  const sameDay = a.monthDay === b.monthDay && a.year === b.year
  const allDay = ca.hm === '12' && ca.period === 'AM' && (new Date(end).getTime() - new Date(start).getTime()) >= 23 * 3600e3
  const date = sameDay
    ? `${a.weekday}, ${a.monthDay}, ${a.year}`
    : a.year === b.year
      ? `${a.weekday}, ${a.monthDay} – ${b.weekday}, ${b.monthDay}, ${b.year}`
      : `${a.weekday}, ${a.monthDay}, ${a.year} – ${b.weekday}, ${b.monthDay}, ${b.year}`
  const time = allDay ? '' : ca.period === cb.period ? `${ca.hm}–${cb.hm} ${cb.period}` : `${ca.hm} ${ca.period} – ${cb.hm} ${cb.period}`
  return { date, time }
}

const textOf = (html: string) =>
  html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()

/** The excerpt, else the body's first paragraph, cut at a word near 200 characters. */
function describe(excerpt: string | undefined, html: string): string {
  const source = excerpt || textOf(html.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? '')
  const decoded = source.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  if (decoded.length <= 200) return decoded
  return decoded.slice(0, 200).replace(/\s+\S*$/, '') + '…'
}

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined)

function place(v: unknown): Place | undefined {
  if (!v || typeof v !== 'object') return undefined
  const o = v as Record<string, unknown>
  const p: Place = { name: str(o.name), address: str(o.address) }
  if (typeof o.lat === 'number' && typeof o.lng === 'number') Object.assign(p, { lat: o.lat, lng: o.lng })
  return p.name || p.address ? p : undefined
}

function compile(collection: Collection, file: string): ContentPage<EventMeta | NewsMeta> {
  const slug = basename(file, '.md')
  const { data, body } = splitFrontMatter(readFileSync(file, 'utf8'), file)
  const html = renderMarkdown(body)
  const title = str(data.title)
  if (!title) throw new Error(`${file}: no title`)
  const excerpt = str(data.excerpt)
  const image = str(data.image)
  // An excerpt that only repeats the title says nothing; describe the post by its body instead.
  const common = { slug, path: `/${collection}/${slug}`, title, image, excerpt, description: describe(excerpt === title ? undefined : excerpt, html) }
  if (collection === 'events') {
    const start = data.start instanceof Date ? data.start.toISOString() : str(data.start)
    const end = data.end instanceof Date ? data.end.toISOString() : str(data.end) ?? start
    if (!start || !end || isNaN(Date.parse(start)) || isNaN(Date.parse(end))) throw new Error(`${file}: bad start/end`)
    const p = parts(start, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
    const meta: EventMeta = {
      ...common,
      start,
      end,
      year: Number(p.year),
      day: `${p.weekday}, ${p.month} ${p.day}`,
      ...when(start, end),
      location: place(data.location),
    }
    return { meta: prune(meta), html }
  }
  const date = data.date instanceof Date ? data.date.toISOString() : str(data.date)
  if (!date || isNaN(Date.parse(date))) throw new Error(`${file}: bad date`)
  const d = parts(date, { month: 'long', day: 'numeric', year: 'numeric' })
  const categories = Array.isArray(data.categories) ? data.categories.filter((c): c is string => typeof c === 'string') : undefined
  const meta: NewsMeta = { ...common, date, dateLabel: `${d.month} ${d.day}, ${d.year}`, author: str(data.author), categories }
  return { meta: prune(meta), html }
}

/** Drop undefined fields, so the JSON the client gets matches what the prerender used. */
const prune = <T extends object>(o: T): T => JSON.parse(JSON.stringify(o))

export default function content({ root = process.cwd() }: { root?: string } = {}): Plugin {
  const dirs = Object.fromEntries(COLLECTIONS.map(c => [c, resolve(root, 'content', c)])) as Record<Collection, string>
  const collectionOf = (file: string) => COLLECTIONS.find(c => dirname(file) === dirs[c] && file.endsWith('.md'))

  function list(collection: Collection): (EventSummary | NewsSummary)[] {
    const files = readdirSync(dirs[collection]).filter(f => f.endsWith('.md')).sort()
    const metas = files.map(f => compile(collection, join(dirs[collection], f)).meta)
    const key = (m: EventMeta | NewsMeta) => ('start' in m ? m.start : m.date)
    metas.sort((x, y) => (key(x) < key(y) ? 1 : key(x) > key(y) ? -1 : x.slug < y.slug ? -1 : 1))
    return metas.map(m => prune('start' in m
      ? { slug: m.slug, path: m.path, title: m.title, start: m.start, year: m.year, day: m.day, time: m.time, place: m.location?.name ?? m.location?.address }
      : { slug: m.slug, path: m.path, title: m.title, date: m.date, dateLabel: m.dateLabel, categories: m.categories, excerpt: m.excerpt }))
  }

  function reload(server: ViteDevServer) {
    for (const env of Object.values(server.environments)) {
      for (const c of COLLECTIONS) {
        const mod = env.moduleGraph.getModuleById(`\0${VIRTUAL}${c}`)
        if (mod) env.moduleGraph.invalidateModule(mod)
      }
    }
    server.ws.send({ type: 'full-reload' })
  }

  return {
    name: 'hccs-content',
    resolveId(id) {
      if (id.startsWith(VIRTUAL) && COLLECTIONS.includes(id.slice(VIRTUAL.length) as Collection)) return `\0${id}`
    },
    load(id) {
      if (!id.startsWith(`\0${VIRTUAL}`)) return
      const collection = id.slice(VIRTUAL.length + 1) as Collection
      for (const f of readdirSync(dirs[collection])) this.addWatchFile(join(dirs[collection], f))
      // `builtAt`: when the build ran, so the prerender and the hydrating client agree on what's upcoming.
      return `export default ${JSON.stringify(list(collection))}\nexport const builtAt = ${Date.now()}`
    },
    transform(_code, id) {
      const file = id.split('?')[0]
      const collection = collectionOf(file)
      if (!collection) return
      return { code: `export default ${JSON.stringify(compile(collection, file))}`, map: null }
    },
    configureServer(server) {
      const onChange = (file: string) => { if (collectionOf(file)) reload(server) }
      server.watcher.on('add', onChange)
      server.watcher.on('unlink', onChange)
      server.watcher.on('change', onChange)
    },
  }
}
