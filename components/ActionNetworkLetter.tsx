import { useEffect } from 'react'
import css from './ActionNetworkLetter.module.scss'

const stylesheet = 'https://actionnetwork.org/css/style-embed-v3.css'

/**
 * An Action Network letter-campaign (or, with `kind="petition"`, petition) widget, in a white box. Its script fills
 * `#can-<kind>-area-<slug>`; it's added on mount and removed on unmount, so the widget renders again when the page is
 * revisited.
 */
export default function ActionNetworkLetter({ slug, kind = 'letter' }: { slug: string, kind?: 'letter' | 'petition' }) {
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
      // Petitions load from v5, as on the old site; letters from v6.
      script.src = `https://actionnetwork.org/widgets/${kind === 'petition' ? 'v5' : 'v6'}/${kind}/${slug}?format=js&source=widget`
      script.async = true
      document.body.append(script)
    })
    return () => {
      clearTimeout(timer)
      script?.remove()
    }
  }, [slug, kind])
  return (
    <div className={css.frame}>
      <div id={`can-${kind}-area-${slug}`} className={css.area} />
    </div>
  )
}
