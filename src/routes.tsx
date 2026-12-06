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
      { path: '*', element: <NotFound /> },
    ],
  },
]
