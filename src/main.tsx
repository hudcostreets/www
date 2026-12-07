import '@fontsource/barlow/400.css'
import '@fontsource/barlow/500.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow/700.css'
import '@fontsource/barlow/400-italic.css'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/800.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import '../styles/global.scss'

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  type LoaderFunctionArgs,
  matchRoutes,
  type RouteObject,
  RouterContextProvider,
  RouterProvider,
} from 'react-router'
import { routes } from './routes'

/** Load the current page's code before the router starts, so hydration sees the same tree the prerender produced. */
async function resolveLazy(matched: RouteObject[]) {
  await Promise.all(matched.map(async route => {
    if (typeof route.lazy !== 'function') return
    Object.assign(route, await route.lazy(), { lazy: undefined })
  }))
}

/**
 * Run the current page's loaders (events and news posts) up front too, and hand their data to the router, so its
 * first render already has the content instead of a loading state.
 */
async function loaderData(matches: { route: RouteObject, params: LoaderFunctionArgs['params'] }[]) {
  const data: Record<string, unknown> = {}
  const url = new URL(window.location.href)
  for (const { route, params } of matches) {
    if (!route.id || typeof route.loader !== 'function') continue
    const args: LoaderFunctionArgs = { request: new Request(url), url, pattern: route.path ?? '', params, context: new RouterContextProvider() }
    data[route.id] = await route.loader(args)
  }
  return data
}

const root = document.getElementById('root')!
const matches = matchRoutes(routes, window.location) ?? []
await resolveLazy(matches.map(m => m.route))
const router = createBrowserRouter(routes, { hydrationData: { loaderData: await loaderData(matches) } })
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
// Built pages arrive prerendered (`scripts/prerender.mjs`); the dev server's don't.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
