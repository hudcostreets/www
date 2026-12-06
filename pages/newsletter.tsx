import PageHeader from '../components/PageHeader'
import { Row, RowList, RowTitle } from '../components/RowList'

const NEWSLETTER = 'https://newsletter.hudcostreets.org/'

const issues = [
  {
    title: 'October 2025',
    href: 'https://newsletter.hudcostreets.org/archive/october-2025-latest-advocacy-news-and-membership/',
    summary: 'Latest advocacy news and membership',
  },
]

export default function Newsletter() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Newsletter">
        <p className="lede">
          Our monthly newsletter tells you what we've been up to in our efforts to improving safety for all road users.
          We'll have news about bike infrastructure, pedestrian safety, transit connections, community rides and events,
          and opportunities to volunteer.
        </p>
        <a href={NEWSLETTER} target="_blank" rel="noreferrer" className="pill">Subscribe</a>
      </PageHeader>
      <section className="container section">
        <h2 className="display display-56 green">Recent issues</h2>
        <RowList ruled>
          {issues.map(issue => (
            <Row key={issue.href} head={<RowTitle href={issue.href}>{issue.title}</RowTitle>}>{issue.summary}</Row>
          ))}
        </RowList>
      </section>
    </div>
  )
}
