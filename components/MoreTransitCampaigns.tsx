import { Link } from 'react-router'
import { campaigns } from './site'
import css from './MoreTransitCampaigns.module.scss'

const logos: Record<string, string> = {
  '/better-light-rail': '/images/blr-logo-trim.png',
  '/a-better-path': '/images/abp-logo-trim.png',
  '/better-buses': '/images/better-buses-logo-trim.png',
}

/** Logo cards linking to the other transit campaigns, at the foot of each one's page. */
export default function MoreTransitCampaigns({ current }: { current: string }) {
  const others = campaigns.filter(c => c.path !== current && logos[c.path])
  return (
    <section className={`container ${css.section}`}>
      <h2 className={`display display-44 ${css.heading}`}>MORE TRANSIT CAMPAIGNS</h2>
      <div className={css.grid}>
        {others.map(c => (
          <Link key={c.path} to={c.path} className={css.card}>
            <div className={css.logo}><img src={logos[c.path]} alt={c.label} loading="lazy" /></div>
            <span className="arrow-link">Explore campaign →</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
