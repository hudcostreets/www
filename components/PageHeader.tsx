import { Fragment, type ReactNode } from 'react'
import { Link } from 'react-router'
import css from './PageHeader.module.scss'

export interface Crumb {
  label: string
  path?: string
}

/**
 * Top of an inner page: breadcrumb trail, big title, then whatever follows (lede, buttons, stats), closed by a dark
 * rule. The current page is the last crumb; it's added from `title` unless `crumbs` already ends with it.
 */
export default function PageHeader({ crumbs, title, current, children, rule = true }: {
  crumbs: Crumb[]
  title: ReactNode
  /** Breadcrumb label for this page, when `title` isn't plain text. */
  current?: string
  children?: ReactNode
  rule?: boolean
}) {
  const here = current ?? (typeof title === 'string' ? title : undefined)
  return (
    <header className={`container ${css.header}`}>
      <nav className={css.crumbs} aria-label="Breadcrumb">
        {crumbs.map((c, i) => (
          <Fragment key={c.label}>
            {i > 0 && ' / '}
            {c.path ? <Link to={c.path}>{c.label}</Link> : c.label}
          </Fragment>
        ))}
        {here && <> / <span className={css.here}>{here}</span></>}
      </nav>
      <h1 className="display display-88">{title}</h1>
      {children}
      {rule && <hr className={css.rule} />}
    </header>
  )
}
