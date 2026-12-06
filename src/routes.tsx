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
      page('/vision-zero/boulevard-east', () => import('../pages/vision-zero/boulevard-east')),
      { path: '*', element: <NotFound /> },
    ],
  },
]
