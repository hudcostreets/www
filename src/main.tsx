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
import { createBrowserRouter, matchRoutes, type RouteObject, RouterProvider } from 'react-router'
import { routes } from './routes'

/** Load the current page's code before the router starts, so hydration sees the same tree the prerender produced. */
async function resolveLazy(matched: RouteObject[]) {
  await Promise.all(matched.map(async route => {
    if (typeof route.lazy !== 'function') return
    Object.assign(route, await route.lazy(), { lazy: undefined })
  }))
}

const root = document.getElementById('root')!
await resolveLazy((matchRoutes(routes, window.location) ?? []).map(m => m.route))
const app = (
  <StrictMode>
    <RouterProvider router={createBrowserRouter(routes)} />
  </StrictMode>
)
// Built pages arrive prerendered (`scripts/prerender.mjs`); the dev server's don't.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
