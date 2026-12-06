import { useEffect } from 'react'
import { type Location, Outlet, ScrollRestoration, useLocation } from 'react-router'
import Footer from './Footer'
import Header from './Header'
import { titleFor } from './site'

/**
 * Every page load starts on a history entry keyed "default", so keying scroll positions by entry alone would make a
 * freshly loaded page jump to wherever the previous fresh load in the tab was scrolled. Key those entries by path.
 */
const scrollKey = (location: Location) => location.key === 'default' ? location.pathname : location.key

export default function Layout() {
  const { pathname } = useLocation()
  useEffect(() => { document.title = titleFor(pathname) }, [pathname])
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration getKey={scrollKey} />
    </>
  )
}
