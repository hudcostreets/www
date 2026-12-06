/**
 * Build-time renderer: `scripts/prerender.mjs` calls `render` for every route and writes the HTML into `dist/client`,
 * so each page is served as real HTML (for search engines and link previews) and then hydrated.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { siteName, titleFor } from '../components/site'
import { routes } from './routes'

/** Every concrete path in the route table (not the `*` catch-all). */
export const paths: string[] = routes
  .flatMap(r => r.children ?? [r])
  .map(r => r.path)
  .filter((p): p is string => !!p && p !== '*')

export { siteName, titleFor }

export async function render(path: string): Promise<{ html: string, status: number }> {
  const handler = createStaticHandler(routes)
  const context = await handler.query(new Request(new URL(path, 'http://localhost')))
  if (context instanceof Response) throw new Error(`${path}: route answered with a ${context.status} response`)
  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )
  return { html, status: context.statusCode }
}
