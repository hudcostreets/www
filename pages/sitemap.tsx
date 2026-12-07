import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import { campaigns, donate, nav, siteName, unlisted, visionZeroProjects, type PageLink } from '../components/site'
import css from './sitemap.module.scss'

interface Column {
  label: string
  path: string
  /** Dark header bar (the always-visible Donate button's group), instead of green. */
  dark?: boolean
  lists: { heading?: PageLink, pages: PageLink[] }[]
}

const visionZero = campaigns.find(c => c.path === '/vision-zero')

/**
 * One column per header menu. Campaigns splits into transit campaigns and Vision Zero's corridor projects; a menu with
 * no sub-pages lists its own page. Pages outside the menus (`unlisted`) follow in their menu's column.
 */
const columns: Column[] = [
  ...nav.map(group => {
    const more = unlisted[group.label] ?? []
    return {
      label: group.label,
      path: group.path,
      lists: group.label === 'Campaigns'
        ? [
          { heading: { path: '', label: 'Transit' }, pages: campaigns.filter(c => c !== visionZero) },
          ...(visionZero ? [{ heading: visionZero, pages: visionZeroProjects }] : []),
          ...(more.length ? [{ heading: { path: '', label: 'More' }, pages: more }] : []),
        ]
        : [{ pages: [...(group.pages.length ? group.pages : [{ path: group.path, label: group.label }]), ...more] }],
    }
  }),
  { label: 'Support', path: donate.path, dark: true, lists: [{ pages: [donate] }] },
]

export default function Sitemap() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Sitemap' }]} current="" title="Sitemap" />
      <section className="container section">
        <div className={css.map}>
          <Link to="/" className={css.home}>
            <img src="/images/hccs-logo.png" alt="" width={52} height={52} />
            <span>{siteName}</span>
          </Link>
          <div className={css.columns}>
            {columns.map(col => (
              <div key={col.label} className={css.column}>
                <Link to={col.path} className={`${css.head} ${col.dark ? css.dark : ''}`}>{col.label}</Link>
                {col.lists.map((list, i) => (
                  <div key={list.heading?.label ?? i} className={css.list}>
                    {list.heading && (
                      <div className={css.subhead}>
                        {list.heading.path ? <Link to={list.heading.path}>{list.heading.label}</Link> : list.heading.label}
                      </div>
                    )}
                    <ul>
                      {list.pages.map(p => <li key={p.path}><Link to={p.path}>{p.label}</Link></li>)}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
