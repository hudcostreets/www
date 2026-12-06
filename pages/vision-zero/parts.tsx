import type { ReactNode } from 'react'
import Stats, { type Stat } from '../../components/Stats'
import css from './parts.module.scss'

/** `Stats` in its own section, under a page's header. */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <section className={`container ${css.statsSection}`}>
      <Stats stats={stats} />
    </section>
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
