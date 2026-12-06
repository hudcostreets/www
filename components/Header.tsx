import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { donate, nav, type NavGroup } from './site'
import css from './Header.module.scss'

/** A menu is highlighted on its own page and on any page under one of its links (e.g. Vision Zero projects). */
function inGroup(group: NavGroup, pathname: string) {
  return [group.path, ...group.pages.map(p => p.path)].some(path => pathname === path || pathname.startsWith(`${path}/`))
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMenuOpen(false), [pathname])

  return (
    <header className={css.header}>
      <div className={css.bar}>
        <Link to="/" className={css.logo}>
          <img src="/images/hccs-logo-reversed.png" alt="Hudson County Complete Streets" width={64} height={64} />
        </Link>
        <nav className={css.links} aria-label="Main">
          {nav.map(group => (
            <div key={group.label} className={css.group}>
              <Link to={group.path} className={`${css.groupLink} ${inGroup(group, pathname) ? css.active : ''}`}>{group.label}</Link>
              {group.pages.length > 0 && (
                <div className={css.menu}>
                  {group.pages.map(page => (
                    <NavLink key={page.path} to={page.path} className={css.menuLink}>{page.label}</NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>
        <Link to={donate.path} className={`pill light ${css.donate}`}>{donate.label}</Link>
        <button
          className={css.burger}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span /><span /><span />
        </button>
      </div>
      {menuOpen && (
        <nav className={css.panel} aria-label="Main">
          {nav.map(group => (
            <div key={group.label} className={css.panelGroup}>
              <NavLink to={group.path} className={css.panelHead}>{group.label}</NavLink>
              {group.pages.map(page => (
                <NavLink key={page.path} to={page.path} className={css.panelLink}>{page.label}</NavLink>
              ))}
            </div>
          ))}
        </nav>
      )}
    </header>
  )
}
