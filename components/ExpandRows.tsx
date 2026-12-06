import { type ReactNode, useId, useState } from 'react'
import css from './ExpandRows.module.scss'

export interface ExpandRow {
  key: string
  /**
   * The row itself. Pass a function to place the "View photo +" prompt yourself (e.g. inside one of the row's columns);
   * otherwise it sits at the row's right end. Use only phrasing elements (`<span>`s): the head goes inside a button.
   */
  head: ReactNode | ((prompt: ReactNode) => ReactNode)
  /** Prompt beside the + ("View photo"); reads "Hide" while open. */
  label?: string
  /** Shown below the row while it's open; rows without one don't open. */
  body?: ReactNode
}

/** Rows between rules, each optionally opening (one at a time) to show more below it. */
export default function ExpandRows({ rows, headClassName, bodyClassName, heading: Heading }: {
  rows: ExpandRow[]
  /** Each row head's layout: padding, gap, columns. */
  headClassName: string
  bodyClassName?: string
  /** Wrap each toggle in a heading (FAQ questions). */
  heading?: 'h3' | 'h4'
}) {
  const [open, setOpen] = useState(-1)
  const id = useId()
  return (
    <div className={css.list}>
      {rows.map((row, i) => {
        const isOpen = open === i
        if (!row.body) {
          return (
            <div key={row.key} className={css.row}>
              <div className={`${css.head} ${headClassName}`}>
                {typeof row.head === 'function' ? row.head(null) : row.head}
              </div>
            </div>
          )
        }
        const prompt = (
          <span className={css.prompt}>
            {row.label && <span className={css.label}>{isOpen ? 'Hide' : row.label}</span>}
            <span className={css.sign} aria-hidden>{isOpen ? '−' : '+'}</span>
          </span>
        )
        const toggle = (
          <button
            className={`${css.head} ${css.toggle} ${headClassName}`}
            aria-expanded={isOpen}
            aria-controls={`${id}-${i}`}
            onClick={() => setOpen(isOpen ? -1 : i)}
          >
            {typeof row.head === 'function'
              ? row.head(prompt)
              : <><span className={css.content}>{row.head}</span>{prompt}</>}
          </button>
        )
        return (
          <div key={row.key} className={css.row}>
            {Heading ? <Heading className={css.heading}>{toggle}</Heading> : toggle}
            {isOpen && <div id={`${id}-${i}`} className={bodyClassName}>{row.body}</div>}
          </div>
        )
      })}
    </div>
  )
}
