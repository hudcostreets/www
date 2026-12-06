import { useEffect } from 'react'
import css from './ActionNetworkLetter.module.scss'

const stylesheet = 'https://actionnetwork.org/css/style-embed-v3.css'

/**
 * An Action Network letter-campaign widget, in a white box. Its script fills `#can-letter-area-<slug>`; it's added on
 * mount and removed on unmount, so the widget renders again when the page is revisited.
 */
export default function ActionNetworkLetter({ slug }: { slug: string }) {
  useEffect(() => {
    if (!document.querySelector(`link[href="${stylesheet}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = stylesheet
      document.head.append(link)
    }
    // Deferred a tick, so a mount that's immediately undone (React's dev-mode double mount) never adds the script.
    let script: HTMLScriptElement | undefined
    const timer = setTimeout(() => {
      script = document.createElement('script')
      script.src = `https://actionnetwork.org/widgets/v6/letter/${slug}?format=js&source=widget`
      script.async = true
      document.body.append(script)
    })
    return () => {
      clearTimeout(timer)
      script?.remove()
    }
  }, [slug])
  return (
    <div className={css.frame}>
      <div id={`can-letter-area-${slug}`} className={css.area} />
    </div>
  )
}
