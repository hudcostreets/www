import { Link } from 'react-router'
import css from './ImageCards.module.scss'

export interface ImageCard {
  title: string
  text: string
  /** Under `public/`, e.g. `/images/advocacy/path.jpg`. */
  image: string
  alt?: string
  /** Show the whole image (banners with text) instead of filling the frame. */
  contain?: boolean
  /** A site path, or an outside URL (opened in a new tab). Without one, the card has no link. */
  link?: { href: string, label: string }
}

/** Cards with a photo over a heading, a short text and a link (Advocacy's campaigns, Get Involved's ways to help). */
export default function ImageCards({ items }: { items: ImageCard[] }) {
  return (
    <div className={css.grid}>
      {items.map(item => (
        <div key={item.title} className={css.card}>
          <div className={`${css.photo} ${item.contain ? css.contain : ''}`}><img src={item.image} alt={item.alt ?? ''} loading="lazy" /></div>
          <h3 className={`display display-32 ${css.title}`}>{item.title}</h3>
          <p className={css.text}>{item.text}</p>
          {item.link && (item.link.href.startsWith('/')
            ? <Link to={item.link.href} className="arrow-link">{item.link.label} →</Link>
            : <a href={item.link.href} target="_blank" rel="noreferrer" className="arrow-link">{item.link.label} ↗</a>)}
        </div>
      ))}
    </div>
  )
}
