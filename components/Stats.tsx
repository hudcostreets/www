import type { CSSProperties } from 'react'
import css from './Stats.module.scss'

export interface Stat {
  value: string
  label: string
}

/** A row of big green figures over short labels, split by thin rules; two to a row on phones. */
export default function Stats({ stats, className }: { stats: Stat[], className?: string }) {
  return (
    <div className={`${css.stats} ${className ?? ''}`} style={{ '--n': stats.length } as CSSProperties}>
      {stats.map(s => (
        <div key={s.label} className={css.stat}>
          <div className={css.value}>{s.value}</div>
          <div className={css.label}>{s.label}</div>
        </div>
      ))}
    </div>
  )
}
