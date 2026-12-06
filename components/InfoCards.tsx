import type { ReactNode } from 'react'
import css from './InfoCards.module.scss'

/** Grid of pale-green cards, each a heading over a short text (Contact, Donate, Membership, Leadership). */
export function InfoCards({ columns = 3, children }: { columns?: 2 | 3, children: ReactNode }) {
  return <div className={`${css.grid} ${columns === 2 ? css.two : css.three}`}>{children}</div>
}

export function InfoCard({ title, children }: { title: string, children: ReactNode }) {
  return (
    <div className={css.card}>
      <h3 className={`display ${css.title}`}>{title}</h3>
      {children}
    </div>
  )
}

/** Body text inside an `InfoCard`. */
export function InfoText({ children }: { children: ReactNode }) {
  return <div className={css.text}>{children}</div>
}
