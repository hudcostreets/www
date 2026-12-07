import type { ComponentType } from 'react'
import type { LoaderFunction, RouteObject } from 'react-router'
import Layout from '../components/Layout'
import Home from '../pages/home'
import NotFound from '../pages/not-found'

/** A page whose code loads when it's first visited. */
function page(path: string, load: () => Promise<{ default: ComponentType }>): RouteObject {
  return { path, lazy: async () => ({ Component: (await load()).default }) }
}

/**
 * A page whose content comes from its `loader` (an event or news post, by slug). The loader runs before the page
 * renders: in the prerender, on first load (`src/main.tsx`) and on navigation. `handle` names the page's title.
 */
function dataPage(
  id: string,
  path: string,
  load: () => Promise<{ default: ComponentType, loader: LoaderFunction, handle: unknown }>,
): RouteObject {
  return { id, path, lazy: async () => { const m = await load(); return { Component: m.default, loader: m.loader, handle: m.handle } } }
}

/** Path → page. Every path here should also appear in `components/site.ts` (the header menus and sitemap). */
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      page('/better-light-rail', () => import('../pages/better-light-rail')),
      page('/a-better-path', () => import('../pages/a-better-path')),
      page('/better-buses', () => import('../pages/better-buses')),
      page('/vision-zero', () => import('../pages/vision-zero/index')),
      page('/vision-zero/14th-st-viaduct', () => import('../pages/vision-zero/14th-st-viaduct')),
      page('/vision-zero/paterson-plank-road', () => import('../pages/vision-zero/paterson-plank-road')),
      page('/vision-zero/jfk-blvd-pavonia', () => import('../pages/vision-zero/jfk-blvd-pavonia')),
      page('/vision-zero/jfk-blvd-route-139', () => import('../pages/vision-zero/jfk-blvd-route-139')),
      page('/vision-zero/willow-avenue', () => import('../pages/vision-zero/willow-avenue')),
      page('/vision-zero/braddock-park', () => import('../pages/vision-zero/braddock-park')),
      page('/vision-zero/clay-bridge-st-bridges', () => import('../pages/vision-zero/clay-bridge-st-bridges')),
      page('/vision-zero/boulevard-east', () => import('../pages/vision-zero/boulevard-east')),
      page('/vision-zero/bike-network', () => import('../pages/vision-zero/bike-network')),
      page('/vision-zero/route-139', () => import('../pages/vision-zero/route-139')),
      page('/coalitions', () => import('../pages/coalitions')),
      page('/partners', () => import('../pages/partners')),
      page('/impact', () => import('../pages/impact')),
      page('/data', () => import('../pages/data')),
      page('/calendar', () => import('../pages/calendar')),
      page('/membership', () => import('../pages/membership')),
      page('/newsletter', () => import('../pages/newsletter')),
      page('/our-story', () => import('../pages/our-story')),
      page('/vision', () => import('../pages/vision')),
      page('/leadership', () => import('../pages/leadership')),
      page('/contact', () => import('../pages/contact')),
      page('/donate', () => import('../pages/donate')),
      page('/sponsorship', () => import('../pages/sponsorship')),
      page('/sitemap', () => import('../pages/sitemap')),
      page('/events', () => import('../pages/events')),
      dataPage('event', '/events/:slug', () => import('../pages/event')),
      page('/news', () => import('../pages/news')),
      dataPage('news-post', '/news/:slug', () => import('../pages/news-post')),
      // Pages carried over from the Squarespace site
      page('/advocacy', () => import('../pages/advocacy')),
      page('/fixjfkblvd', () => import('../pages/fixjfkblvd/index')),
      page('/fixjfkblvd/action', () => import('../pages/fixjfkblvd/action')),
      page('/hblr/action', () => import('../pages/hblr/action')),
      page('/hblr/volunteer', () => import('../pages/hblr/volunteer')),
      page('/panynj/action', () => import('../pages/panynj/action')),
      page('/panynj/volunteer', () => import('../pages/panynj/volunteer')),
      page('/viaduct/action', () => import('../pages/viaduct/action')),
      page('/get-involved', () => import('../pages/get-involved')),
      page('/bike-shops', () => import('../pages/bike-shops')),
      page('/education', () => import('../pages/education/index')),
      page('/education/cs-presentation', () => import('../pages/education/cs-presentation')),
      page('/education/bike-network-presentation', () => import('../pages/education/bike-network-presentation')),
      page('/citi-bike-data', () => import('../pages/citi-bike-data')),
      page('/library', () => import('../pages/library')),
      page('/2026-transit-forum', () => import('../pages/2026-transit-forum/index')),
      page('/2023-hc-candidate-forum', () => import('../pages/2023-hc-candidate-forum')),
      page('/media', () => import('../pages/media')),
      page('/financials', () => import('../pages/financials')),
      page('/careers', () => import('../pages/careers')),
      page('/privacy', () => import('../pages/privacy')),
      { path: '*', element: <NotFound /> },
    ],
  },
]
