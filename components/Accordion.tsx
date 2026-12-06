import { type ReactNode, useId, useState } from 'react'
import { Link } from 'react-router'
import css from './Accordion.module.scss'

export interface AccordionItem {
  title: string
  body: ReactNode
  /** Line-art icon in a green circle: SVG child elements in a 24×24 viewBox. */
  icon?: ReactNode
  /** Optional "Learn more →" link. */
  href?: string
}

/** Stacked rows that open one at a time ("A rising tide lifts all ships" on the home page). */
export default function Accordion({ items, initialOpen = 0 }: { items: AccordionItem[], initialOpen?: number }) {
  const [open, setOpen] = useState(initialOpen)
  const id = useId()
  return (
    <div className={css.list}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.title} className={css.item}>
            <button
              className={css.row}
              aria-expanded={isOpen}
              aria-controls={`${id}-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              {item.icon && (
                <span className={css.icon}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {item.icon}
                  </svg>
                </span>
              )}
              <span className={`display display-36 ${css.title}`}>{item.title}</span>
              <span className={css.sign} aria-hidden>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div id={`${id}-${i}`} className={css.body}>
                <div className={css.text}>{item.body}</div>
                {item.href && <Link to={item.href} className="arrow-link">Learn more →</Link>}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
