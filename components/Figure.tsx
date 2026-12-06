import css from './Figure.module.scss'

/** Rounded, bordered image with an optional caption below. */
export default function Figure({ src, alt, caption, large }: {
  src: string
  alt: string
  caption?: string
  /** Bigger corner radius, for full-width maps and heroes. */
  large?: boolean
}) {
  return (
    <figure className={css.figure}>
      <div className={`${css.frame} ${large ? css.large : ''}`}>
        <img src={src} alt={alt} loading="lazy" />
      </div>
      {caption && <figcaption className={css.caption}>{caption}</figcaption>}
    </figure>
  )
}
