import { Outlet, ScrollRestoration } from 'react-router'
import Footer from './Footer'
import Header from './Header'

export default function Layout() {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
