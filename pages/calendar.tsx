import { Link } from 'react-router'
import PageHeader from '../components/PageHeader'
import css from './calendar.module.scss'

const CALENDAR = 'https://calendar.google.com/calendar/embed?src=c_ogo8agb1qpgn29vu6otc0pku1k%40group.calendar.google.com&ctz=America%2FNew_York'

export default function Calendar() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Calendar">
        <p className="lede">
          Community rides, meetings, canvassing, and events. Past events are on the <Link to="/events">events page</Link>.
        </p>
      </PageHeader>
      <section className="container section">
        <div className={css.frame}>
          <iframe src={CALENDAR} title="Hudson County Complete Streets calendar" />
        </div>
      </section>
    </div>
  )
}
