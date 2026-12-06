import { type CSSProperties, useRef, useState } from 'react'
import css from './PhotoCarousel.module.scss'

export interface Photo {
  src: string
  alt: string
  caption: string
  /** CSS `object-position` for the crop, e.g. `center 30%`. */
  pos?: string
}

/**
 * Endless photo strip with prev/next buttons and swipe. Renders the photos three times over and, after each move,
 * quietly jumps back into the middle copy, so it never runs out in either direction.
 */
export default function PhotoCarousel({ photos }: { photos: Photo[] }) {
  const n = photos.length
  const [slide, setSlide] = useState(n)
  const [animate, setAnimate] = useState(true)
  const swipeX = useRef<number | null>(null)

  const go = (d: number) => {
    setAnimate(true)
    setSlide(s => s + d)
  }
  const onTransitionEnd = () => {
    if (slide >= 2 * n || slide < n) {
      setAnimate(false)
      setSlide(s => ((s % n) + n) % n + n)
    }
  }

  const style = { '--slide': slide } as CSSProperties
  return (
    <div
      className={css.viewport}
      onPointerDown={e => { swipeX.current = e.clientX }}
      onPointerUp={e => {
        if (swipeX.current === null) return
        const dx = e.clientX - swipeX.current
        swipeX.current = null
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
      }}
    >
      <div className={`${css.track} ${animate ? css.animate : ''}`} style={style} onTransitionEnd={onTransitionEnd}>
        {[...photos, ...photos, ...photos].map((p, i) => (
          <figure key={i} className={css.slide} aria-hidden={i < n || i >= 2 * n}>
            <div className={css.frame}>
              <img src={p.src} alt={p.alt} style={{ objectPosition: p.pos }} draggable={false} loading="lazy" />
            </div>
            <figcaption className={css.caption}>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <button className={`${css.arrow} ${css.prev}`} aria-label="Previous photos" onClick={() => go(-1)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
      </button>
      <button className={`${css.arrow} ${css.next}`} aria-label="Next photos" onClick={() => go(1)}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
      </button>
    </div>
  )
}
