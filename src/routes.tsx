import type { RouteObject } from 'react-router'
import Layout from '../components/Layout'
import Home from '../pages/home'
import NotFound from '../pages/not-found'

/** Path → page. Every path here should also appear in `components/site.ts` (the header menus and sitemap). */
export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
