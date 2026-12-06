import type { ReactNode } from 'react'
import css from './parts.module.scss'

/** Row of big green numbers with labels ("6,000+ pedestrians a day"). */
export function StatRow({ stats }: { stats: { value: string, label: string }[] }) {
  return (
    <section className={`container ${css.statsSection}`}>
      <div className={css.stats}>
        {stats.map(s => (
          <div key={s.label} className={css.stat}>
            <div className={`display ${css.statValue}`}>{s.value}</div>
            <div className={css.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Tinted news box: date label, headline, summary, and a link out ("May 2025 · Win"). */
export function Callout({ label, title, link, children }: {
  label: string
  title: string
  link?: { href: string, label: string }
  children: ReactNode
}) {
  return (
    <div className={css.callout}>
      <div className="eyebrow">{label}</div>
      <div className={css.calloutBody}>
        <div className={`display ${css.calloutTitle}`}>{title}</div>
        <div className={css.calloutText}>{children}</div>
      </div>
      {link && (
        <a href={link.href} target="_blank" rel="noreferrer" className={`arrow-link ${css.calloutLink}`}>{link.label}</a>
      )}
    </div>
  )
}

/** Pill button to another site (opens in a new tab). `ghost` is the green-outline variant. */
export function ExternalButton({ href, ghost, download, children }: {
  href: string
  ghost?: boolean
  /** Download the file instead of opening it. */
  download?: boolean
  children: ReactNode
}) {
  return (
    <a
      href={href}
      className={`pill ${ghost ? css.ghost : ''}`}
      {...(download ? { download: '' } : { target: '_blank', rel: 'noreferrer' })}
    >
      {children}
    </a>
  )
}
