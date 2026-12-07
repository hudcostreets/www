import css from './EmbedFrame.module.scss'

/**
 * An embedded page from another site (Google Slides or Maps, YouTube, a data tool) in a rounded frame. `ratio` keeps
 * the frame's shape as it narrows (slides, video); `height` fixes it instead (maps, tools, forms).
 */
export default function EmbedFrame({ src, title, ratio, height }: {
  src: string
  /** What the frame shows, for screen readers. */
  title: string
  /** Width / height, e.g. `16 / 9`. */
  ratio?: string
  /** CSS height, e.g. `clamp(480px, 60vw, 720px)`. */
  height?: string
}) {
  return (
    <div className={css.frame} style={ratio ? { aspectRatio: ratio } : { height: height ?? '600px' }}>
      <iframe src={src} title={title} loading="lazy" allowFullScreen />
    </div>
  )
}
