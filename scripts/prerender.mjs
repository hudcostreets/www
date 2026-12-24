#!/usr/bin/env node
/**
 * After `vite build`: render every route (see `src/entry-server.tsx`) into `dist/client`, as `<path>.html` (`index.html`
 * for home, `404.html` for unknown paths), with the page's title and description in the head. The Worker's static
 * assets serve `/foo` from `foo.html`.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'

const client = 'dist/client'
// The site's public origin, for `og:url` and `og:image`. Link previews fetch `og:image` from here, so it has to be a host
// that serves this build: hudcostreets.org only once it moves here from Squarespace.
const origin = 'https://new.hccs.dev'
const { paths, render, titleFor } = await import(pathToFileURL('dist/prerender/entry-server.js').href)
const template = readFileSync(join(client, 'index.html'), 'utf8')
const defaultDescription = template.match(/<meta name="description" content="([^"]*)"/)[1]

/** Plain text of an HTML fragment, entities left encoded (so it can go straight into an attribute). */
const textOf = html => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
const attr = text => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** `page`: what `render` says about the page; its description (events, posts) wins over the lede's. */
function fill(path, body, page = {}) {
  const title = page.title ?? titleFor(path)
  const lede = body.match(/<p class="lede[^"]*"[^>]*>([\s\S]*?)<\/p>/)
  const description = page.description ? attr(page.description) : lede ? textOf(lede[1]) : defaultDescription
  const head = [
    `<meta property="og:title" content="${attr(title)}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${origin}${path}" />`,
    `<meta property="og:image" content="${origin}/og.jpg" />`,
    `<meta property="og:type" content="website" />`,
  ].join('\n    ')
  // Replacer functions, so a `$&` or `$'` in page text is inserted as is.
  return template
    .replace(/<title>[^<]*<\/title>/, () => `<title>${attr(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, () => `<meta name="description" content="${description}"`)
    .replace('  </head>', () => `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
}

function write(file, html) {
  const out = join(client, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

for (const path of paths) {
  const { html, status, title, description } = await render(path)
  if (status !== 200) throw new Error(`${path}: rendered with status ${status}`)
  write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, fill(path, html, { title, description }))
}
const { html } = await render('/404')
write('404.html', fill('/404', html))
console.log(`prerendered ${paths.length} pages + 404.html`)
