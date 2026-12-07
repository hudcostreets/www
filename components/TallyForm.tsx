import { useEffect } from 'react'
import css from './TallyForm.module.scss'

const script = 'https://tally.so/widgets/embed.js'

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void }
  }
}

/** A Tally form (volunteer sign-ups), sized to its content by Tally's embed script. */
export default function TallyForm({ id, title }: { id: string, title: string }) {
  useEffect(() => {
    if (window.Tally) {
      window.Tally.loadEmbeds()
      return
    }
    if (document.querySelector(`script[src="${script}"]`)) return
    const s = document.createElement('script')
    s.src = script
    s.async = true
    s.onload = () => window.Tally?.loadEmbeds()
    document.body.append(s)
  }, [id])
  return (
    <div className={css.frame}>
      <iframe
        data-tally-src={`https://tally.so/embed/${id}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
        title={title}
        loading="lazy"
      />
    </div>
  )
}
