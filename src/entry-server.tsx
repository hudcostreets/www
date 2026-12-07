/**
 * Build-time renderer: `scripts/prerender.mjs` calls `render` for every route and writes the HTML into `dist/client`,
 * so each page is served as real HTML (for search engines and link previews) and then hydrated.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import events from 'virtual:content/events'
import news from 'virtual:content/news'
import { documentTitle, type PageHandle, titleFor } from '../components/site'
import { routes } from './routes'

/** Every concrete path in the route table (not the `*` catch-all or `:slug` patterns), plus every event and post. */
export const paths: string[] = [
  ...routes
    .flatMap(r => r.children ?? [r])
    .map(r => r.path)
    .filter((p): p is string => !!p && p !== '*' && !p.includes(':')),
  ...events.map(e => e.path),
  ...news.map(n => n.path),
]

export { titleFor }

/**
 * A page's HTML and status, plus its title and (for events and news posts) description, from the page's route
 * `handle` and loader data.
 */
export async function render(path: string): Promise<{ html: string, status: number, title: string, description?: string }> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(path, 'http://localhost')))
  if (context instanceof Response) throw new Error(`${path}: route answered with a ${context.status} response`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  const leaf = context.matches[context.matches.length - 1]
  const data = context.loaderData[leaf.route.id]
  const handle = leaf.route.handle as PageHandle | undefined
  return { html, status: context.statusCode, title: documentTitle(path, handle, data), description: handle?.description?.(data) }
}
