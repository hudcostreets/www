import type { ReactNode } from 'react'
import css from './RowList.module.scss'

/**
 * Two-column rows separated by rules: a condensed heading on the left, text on the right (coalitions, FAQs, awards,
 * press clips). `ruled` adds a dark rule above the first row.
 */
export function RowList({ ruled, children }: { ruled?: boolean, children: ReactNode }) {
  return <div className={`${css.list} ${ruled ? css.ruled : ''}`}>{children}</div>
}

export function Row({ head, children }: { head: ReactNode, children?: ReactNode }) {
  return (
    <div className={css.row}>
      <div className={css.head}>{head}</div>
      {children && <div className={css.body}>{children}</div>}
    </div>
  )
}

/** Heading text for a `Row`, in condensed type but not uppercased: an external link (with ↗) when `href` is given. */
export function RowTitle({ href, children }: { href?: string, children: string }) {
  return (
    <div className={css.title}>
      {href ? <a href={href} target="_blank" rel="noreferrer">{children} ↗</a> : children}
    </div>
  )
}
