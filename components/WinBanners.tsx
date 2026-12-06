import Callout from './Callout'
import css from './WinBanners.module.scss'

export interface Win {
  /** "Nov 2025"; shown as "Nov 2025 · Win". */
  date: string
  title: string
  text?: string
  href: string
  /** Defaults to "Read the story". */
  linkText?: string
}

/** Tinted banners announcing a campaign's wins, each linking out to the coverage. */
export default function WinBanners({ wins }: { wins: Win[] }) {
  return (
    <section className={`container ${css.wins}`}>
      {wins.map(w => (
        <Callout key={w.title} label={`${w.date} · Win`} title={w.title} link={{ href: w.href, label: `${w.linkText ?? 'Read the story'} →` }}>
          {w.text}
        </Callout>
      ))}
    </section>
  )
}
