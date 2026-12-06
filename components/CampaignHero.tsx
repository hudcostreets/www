import type { ReactNode } from 'react'
import PageHeader, { type Crumb } from './PageHeader'
import Stats, { type Stat } from './Stats'
import css from './CampaignHero.module.scss'

const transitCrumbs: Crumb[] = [{ label: 'Campaigns' }, { label: 'Transit' }]

/**
 * Top of a transit campaign page: breadcrumb, the campaign's logo standing in for its (visually hidden) title, an
 * optional tagline, the lede and a call to action, then a row of headline numbers. `children` follow the numbers.
 */
export default function CampaignHero({ name, logo, logoWidth, tagline, lede, action, stats, children }: {
  name: string
  logo: string
  /** Logo width at full page width, in px; it shrinks to fit narrow screens. */
  logoWidth: number
  tagline?: string
  lede: ReactNode
  action: ReactNode
  stats: Stat[]
  children?: ReactNode
}) {
  return (
    <>
      <PageHeader crumbs={transitCrumbs} title={<span className="visually-hidden">{name}</span>} current={name}>
        <div className={css.hero}>
          <img src={logo} alt="" className={css.logo} style={{ width: `min(100%, ${logoWidth}px)` }} />
          {tagline && <p className={css.tagline}>{tagline}</p>}
          <p className={`lede ${css.text}`}>{lede}</p>
          {action}
        </div>
      </PageHeader>
      <div className={`container ${css.after}`}>
        <Stats stats={stats} className={css.stats} />
        {children}
      </div>
    </>
  )
}
