import { Fragment, type ReactNode, useId, useRef, useState } from 'react'
import css from './CampaignAsks.module.scss'

export interface Ask {
  title: string
  text: ReactNode
  /** What the panel shows, for the card's "View … →" prompt: "picture", "map", "photos". */
  noun: string
  panel: ReactNode
  /** Panel content runs edge to edge, with no inner padding. */
  bleed?: boolean
}

/**
 * "What we're fighting for": numbered cards, each opening a panel (photo, map, slider) below the row, one at a time.
 * On narrow screens, where the cards stack, a card's panel opens directly beneath it.
 */
export default function CampaignAsks({ asks, intro }: { asks: Ask[], intro?: ReactNode }) {
  const [open, setOpen] = useState(-1)
  const toggles = useRef<(HTMLButtonElement | null)[]>([])
  const id = useId()
  return (
    <section className={`container ${css.section}`}>
      <div className={css.intro}>
        <h2 className="display display-64 green">WHAT WE'RE FIGHTING FOR</h2>
        <div className={css.sub}>
          <div className={`eyebrow ${css.label}`}>Primary campaign asks</div>
          {intro && <p className={css.introText}>{intro}</p>}
        </div>
      </div>
      <div className={css.grid}>
        {asks.map((ask, i) => {
          const isOpen = open === i
          return (
            <Fragment key={ask.title}>
              <div className={`${css.card} ${isOpen ? css.open : ''}`}>
                <span className={css.num} aria-hidden>{i + 1}</span>
                <h3 className={`display display-40 ${css.title}`}>{ask.title}</h3>
                <p className={css.text}>{ask.text}</p>
                <button
                  ref={el => { toggles.current[i] = el }}
                  className={css.toggle}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-${i}`}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  {isOpen ? `Hide ${ask.noun} ↑` : `View ${ask.noun} →`}
                </button>
              </div>
              {isOpen && (
                <div id={`${id}-${i}`} className={`${css.panel} ${ask.bleed ? css.bleed : ''}`}>
                  {ask.panel}
                  <button
                    className={css.close}
                    aria-label="Close"
                    onClick={() => { setOpen(-1); toggles.current[i]?.focus() }}
                  >
                    ×
                  </button>
                </div>
              )}
            </Fragment>
          )
        })}
      </div>
    </section>
  )
}

/** An ask's panel image, centered, with an optional caption. Without `width` it fills the panel. */
export function AskImage({ src, alt, caption, width }: {
  src: string
  alt: string
  caption?: string
  /** Width at full page width, in px; it shrinks to fit narrow screens. */
  width?: number
}) {
  return (
    <figure className={css.figure}>
      <img src={src} alt={alt} style={{ width: width ? `min(100%, ${width}px)` : '100%' }} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
