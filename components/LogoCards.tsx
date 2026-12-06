import css from './LogoCards.module.scss'

export interface LogoCardItem {
  name: string
  href?: string
  /** Logo image; without one, the card shows a blank logo slot. */
  logo?: string
  alt?: string
  /** Round the logo's corners (for logos on a filled square). */
  rounded?: boolean
}

/** Bordered cards with a logo over a name, linking out (Partners, Sponsorship). */
export default function LogoCards({ items, columns = 3, small }: {
  items: LogoCardItem[]
  columns?: 3 | 4
  /** Shorter logo slot and smaller names (sponsors). */
  small?: boolean
}) {
  return (
    <div className={`${css.grid} ${columns === 4 ? css.four : css.three} ${small ? css.small : ''}`}>
      {items.map(item => {
        const inner = (
          <>
            <div className={css.logo}>
              {item.logo
                ? <img src={item.logo} alt={item.alt ?? `${item.name} logo`} className={item.rounded ? css.rounded : undefined} loading="lazy" />
                : <div className={css.blank} />}
            </div>
            <div className={`display ${css.name}`}>{item.name}{item.href && ' ↗'}</div>
          </>
        )
        return item.href
          ? <a key={item.name} href={item.href} target="_blank" rel="noreferrer" className={`${css.card} ${css.link}`}>{inner}</a>
          : <div key={item.name} className={css.card}>{inner}</div>
      })}
    </div>
  )
}
