import PageHeader from '../components/PageHeader'
import css from './data.module.scss'

interface DataTool {
  name: string
  text: string
  href: string
  /** Link text: the tool's address. */
  host: string
  /** Preview image (the tool's own og:image); without one, the card shows a plain tile. */
  image?: string
}

const dataTools: DataTool[] = [
  {
    name: 'Hudson County Crash Data',
    text: 'Crash records across Hudson County.',
    href: 'https://crashes.hudcostreets.org',
    host: 'crashes.hudcostreets.org',
    image: 'https://crashes-data.hccs.dev/og.jpg',
  },
  {
    name: 'PATH Ridership',
    text: 'Station-level PATH ridership trends.',
    href: 'https://path.hudcostreets.org',
    host: 'path.hudcostreets.org',
    image: 'https://pa.hccs.dev/og.png',
  },
  {
    name: 'Citi Bike Data',
    text: 'Visual Citi Bike usage data for Hudson County.',
    href: 'https://ctbk.dev',
    host: 'ctbk.dev',
    image: 'https://ctbk.dev/screenshots/ctbk-og-mosaic.jpg',
  },
  {
    name: 'Library',
    text: 'Reports, studies, and reference documents.',
    href: 'https://hudcostreets.org/library',
    host: 'hudcostreets.org/library',
  },
]

export default function Data() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Data' }]} current="" title="Data">
        <p className="lede">Free tools built by our volunteers, used by residents, reporters, and planners.</p>
      </PageHeader>
      <section className="container section">
        <div className={css.grid}>
          {dataTools.map(tool => (
            <a key={tool.name} href={tool.href} target="_blank" rel="noreferrer" className={css.tool}>
              <div className={css.shot}>
                {tool.image
                  ? <img src={tool.image} alt={`${tool.name} preview`} loading="lazy" />
                  : <span className={css.host}>{tool.host}</span>}
              </div>
              <div className={`display display-32 ${css.name}`}>{tool.name}</div>
              <div className={css.text}>{tool.text}</div>
              <span className={css.link}>{tool.host} ↗</span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
