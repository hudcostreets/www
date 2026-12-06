import type { ReactNode } from 'react'
import { Link } from 'react-router'
import css from './Callout.module.scss'

/**
 * Tinted banner: an eyebrow ("May 2025 · Win"), a headline over a short text, and a link: a site path, or an outside
 * URL (opened in a new tab).
 */
export default function Callout({ label, title, link, children }: {
  label: string
  title: string
  link?: { href: string, label: string }
  children?: ReactNode
}) {
  return (
    <div className={css.callout}>
      <div className="eyebrow">{label}</div>
      <div className={css.body}>
        <h2 className={`display ${css.title}`}>{title}</h2>
        {children && <div className={css.text}>{children}</div>}
      </div>
      {link && (link.href.startsWith('/')
        ? <Link to={link.href} className={`arrow-link ${css.link}`}>{link.label}</Link>
        : <a href={link.href} target="_blank" rel="noreferrer" className={`arrow-link ${css.link}`}>{link.label}</a>)}
    </div>
  )
}
