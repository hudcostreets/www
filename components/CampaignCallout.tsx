import type { ReactNode } from 'react'
import css from './CampaignCallout.module.scss'

/**
 * Green call-to-action box: eyebrow and big title on the left; text, buttons (`actions`, e.g. `.pill.light`) and/or
 * other content on the right. `wide` gives the right side two thirds of the box (for an embedded form).
 */
export default function CampaignCallout({ id, eyebrow, title, text, actions, wide, children }: {
  /** Anchor for in-page links ("Sign the petition"). */
  id?: string
  eyebrow: string
  title: string
  text?: string
  actions?: ReactNode
  wide?: boolean
  children?: ReactNode
}) {
  return (
    <section className={`container ${css.section}`}>
      <div id={id} className={`${css.box} ${wide ? css.wide : ''}`}>
        <div className={css.head}>
          <div className={css.eyebrow}>{eyebrow}</div>
          <h2 className={`display display-56 ${css.title}`}>{title}</h2>
        </div>
        <div className={css.body}>
          {text && <p className={css.text}>{text}</p>}
          {actions && <div className={css.actions}>{actions}</div>}
          {children}
        </div>
      </div>
    </section>
  )
}
