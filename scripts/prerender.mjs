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
const origin = 'https://hudcostreets.org'
const { paths, render, siteName, titleFor } = await import(pathToFileURL('dist/prerender/entry-server.js').href)
const template = readFileSync(join(client, 'index.html'), 'utf8')
const defaultDescription = template.match(/<meta name="description" content="([^"]*)"/)[1]

/** Plain text of an HTML fragment, entities left encoded (so it can go straight into an attribute). */
const textOf = html => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()

function fill(path, body, title = titleFor(path)) {
  const lede = body.match(/<p class="lede[^"]*"[^>]*>([\s\S]*?)<\/p>/)
  const description = lede ? textOf(lede[1]) : defaultDescription
  const head = [
    `<meta property="og:title" content="${title.replace(/&/g, '&amp;')}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${origin}${path}" />`,
    `<meta property="og:type" content="website" />`,
  ].join('\n    ')
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${title.replace(/&/g, '&amp;')}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${description}"`)
    .replace('  </head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
}

function write(file, html) {
  const out = join(client, file)
  mkdirSync(dirname(out), { recursive: true })
  writeFileSync(out, html)
}

for (const path of paths) {
  const { html, status } = await render(path)
  if (status !== 200) throw new Error(`${path}: rendered with status ${status}`)
  write(path === '/' ? 'index.html' : `${path.slice(1)}.html`, fill(path, html))
}
const { html } = await render('/404')
write('404.html', fill('/404', html, `Page not found · ${siteName}`))
console.log(`prerendered ${paths.length} pages + 404.html`)
