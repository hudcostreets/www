import css from './Markdown.module.scss'

/**
 * A post body compiled from Markdown at build time (`scripts/vite-content.ts`, which escapes any raw HTML in the
 * source and builds embeds itself), so it's safe to insert as HTML.
 */
export default function Markdown({ html }: { html: string }) {
  return <div className={`prose ${css.md}`} dangerouslySetInnerHTML={{ __html: html }} />
}
