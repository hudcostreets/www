import { useState } from 'react'
import css from './PhotoSlider.module.scss'

export interface Slide {
  src: string
  alt: string
  caption?: string
  /** `object-position` within the frame. */
  pos?: string
}

/** ← n / N → buttons for stepping through slides. */
export function SlideControls({ index, count, onPrev, onNext, noun = 'photo', center }: {
  index: number
  count: number
  onPrev: () => void
  onNext: () => void
  /** For the buttons' labels: "Previous photo". */
  noun?: string
  center?: boolean
}) {
  return (
    <div className={`${css.controls} ${center ? css.center : ''}`}>
      <button className={css.arrow} aria-label={`Previous ${noun}`} onClick={onPrev}>←</button>
      <div className={css.count} aria-live="polite">{index + 1} / {count}</div>
      <button className={css.arrow} aria-label={`Next ${noun}`} onClick={onNext}>→</button>
    </div>
  )
}

/**
 * One photo at a time, sliding sideways, with an optional caption under each and controls below. `frameClassName`
 * sizes the photo frame (height or aspect ratio); `fit="contain"` shows whole photos of mixed shapes.
 */
export default function PhotoSlider({ photos, frameClassName, fit = 'cover', center }: {
  photos: Slide[]
  frameClassName?: string
  fit?: 'cover' | 'contain'
  /** Center captions and controls. */
  center?: boolean
}) {
  const [index, setIndex] = useState(0)
  const n = photos.length
  return (
    <div className={`${css.slider} ${center ? css.centered : ''}`}>
      <div className={css.viewport}>
        <div className={css.strip} style={{ transform: `translateX(-${index * 100}%)` }}>
          {photos.map((p, i) => (
            <figure key={p.src} className={css.slide} inert={i !== index}>
              <div className={`${css.frame} ${frameClassName ?? ''}`}>
                <img
                  src={p.src}
                  alt={p.alt}
                  className={fit === 'contain' ? css.contain : css.cover}
                  style={p.pos ? { objectPosition: p.pos } : undefined}
                  loading={i === 0 ? undefined : 'lazy'}
                />
              </div>
              {p.caption && <figcaption className={css.caption}>{p.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </div>
      {n > 1 && (
        <SlideControls
          index={index}
          count={n}
          onPrev={() => setIndex(i => (i - 1 + n) % n)}
          onNext={() => setIndex(i => (i + 1) % n)}
          center={center}
        />
      )}
    </div>
  )
}
