import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router'
import Layout from '../components/Layout'
import Home from '../pages/home'
import NotFound from '../pages/not-found'

/** A page whose code loads when it's first visited. */
function page(path: string, load: () => Promise<{ default: ComponentType }>): RouteObject {
  return { path, lazy: async () => ({ Component: (await load()).default }) }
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
      { path: '*', element: <NotFound /> },
    ],
  },
]
