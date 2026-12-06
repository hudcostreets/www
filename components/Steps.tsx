import { Children, type ReactNode } from 'react'
import css from './Steps.module.scss'

/**
 * Numbered rows (01 Background, 02 What's proposed, …), used on the Vision Zero project pages. Numbers come from
 * the order of the `<Step>`s, so reordering or adding one renumbers the rest.
 */
export function Steps({ children }: { children: ReactNode }) {
  return (
    <div className={css.steps}>
      {Children.toArray(children).map((step, i) => (
        <div key={i} className={css.row}>
          <div className={css.num}>{String(i + 1).padStart(2, '0')}</div>
          {step}
        </div>
      ))}
    </div>
  )
}

export function Step({ title, children }: { title: string, children: ReactNode }) {
  return (
    <>
      <h2 className={`display ${css.title}`}>{title}</h2>
      <div className={css.body}>{children}</div>
    </>
  )
}

/** Letter grade in a green box, with its explanation beside it. */
export function Grade({ letter, children }: { letter: string, children: ReactNode }) {
  return (
    <div className={css.grade}>
      <div className={css.letter} aria-label={`Grade: ${letter}`}>{letter}</div>
      <div className={css.gradeText}>{children}</div>
    </div>
  )
}
