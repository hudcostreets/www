import { type CSSProperties, type ReactNode, useState } from 'react'
import { SlideControls } from './PhotoSlider'
import css from './BeforeAfter.module.scss'

export interface BeforeAfterPair {
  title: string
  before: string
  after: string
  beforeAlt: string
  afterAlt: string
}

/**
 * Two columns: `children` (heading, text), then the current pair's title and controls, then `footer`; beside them, the
 * "after" photo laid over the "before" one, revealed right of a draggable divider.
 */
export default function BeforeAfter({ pairs, children, footer }: {
  pairs: BeforeAfterPair[]
  children: ReactNode
  footer?: ReactNode
}) {
  const [index, setIndex] = useState(0)
  const [pos, setPos] = useState(50)
  const pair = pairs[index]
  const n = pairs.length
  const step = (by: number) => {
    setIndex(i => (i + by + n) % n)
    setPos(50)
  }
  return (
    <div className={css.grid}>
      <div className={css.side}>
        {children}
        <div className={css.info}>
          <div className="eyebrow">{pair.title}</div>
          <p className={css.hint}>Drag the slider to see before and after.</p>
          <SlideControls index={index} count={n} onPrev={() => step(-1)} onNext={() => step(1)} noun="before and after" />
        </div>
        {footer}
      </div>
      <div className={css.viewer} style={{ '--pos': `${pos}%` } as CSSProperties}>
        <img src={pair.before} alt={pair.beforeAlt} />
        <img src={pair.after} alt={pair.afterAlt} className={css.after} />
        <span className={`${css.badge} ${css.left}`}>Before</span>
        <span className={`${css.badge} ${css.right}`}>After</span>
        <span className={css.line} aria-hidden />
        <span className={css.handle} aria-hidden>↔</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={e => setPos(Number(e.target.value))}
          aria-label="Before and after slider"
        />
      </div>
    </div>
  )
}
