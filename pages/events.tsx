import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import events, { builtAt } from 'virtual:content/events'
import PageHeader from '../components/PageHeader'
import type { EventSummary } from '../src/content-types'
import css from './events.module.scss'

/** Today's date in New York, as YYYY-MM-DD (event `start`s carry New York offsets, so their first 10 characters match). */
function todayNY(ms: number): string {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(ms).map(x => [x.type, x.value]),
  )
  return `${p.year}-${p.month}-${p.day}`
}

const monthDay = (e: EventSummary) => e.day.split(', ')[1]

/** A year's events, newest first, with repeats of one title (a ride series) folded into a single row. */
type Group = { title: string, events: EventSummary[] }

function groups(list: EventSummary[]): Group[] {
  const byTitle = new Map<string, Group>()
  const out: Group[] = []
  for (const e of list) {
    const key = e.title.trim().toLowerCase()
    const g = byTitle.get(key)
    if (g) g.events.push(e)
    else {
      const created = { title: e.title, events: [e] }
      byTitle.set(key, created)
      out.push(created)
    }
  }
  return out
}

function EventRow({ event }: { event: EventSummary }) {
  return (
    <li className={css.row}>
      <span className={css.date}>{event.day}</span>
      <div className={css.main}>
        <Link to={event.path} className={css.title}>{event.title}</Link>
        {event.place && <span className={css.place}>{event.place}</span>}
      </div>
    </li>
  )
}

function SeriesRow({ group }: { group: Group }) {
  const { events: list } = group
  const latest = list[0]
  return (
    <li className={css.row}>
      <span className={css.date}>{monthDay(list[list.length - 1])} – {monthDay(latest)}</span>
      <div className={css.main}>
        <Link to={latest.path} className={css.title}>{group.title}</Link>
        {latest.place && <span className={css.place}>{latest.place}</span>}
        <span className={css.dates}>
          {list.length} dates:{' '}
          {list.map((e, i) => (
            <span key={e.slug}>{i > 0 && ' · '}<Link to={e.path}>{monthDay(e)}</Link></span>
          ))}
        </span>
      </div>
    </li>
  )
}

export default function Events() {
  // The build's date at first, so the client's first render matches the prerendered page; then the real date.
  const [today, setToday] = useState(() => todayNY(builtAt))
  useEffect(() => setToday(todayNY(Date.now())), [])

  const upcoming = events.filter(e => e.start.slice(0, 10) >= today).reverse()
  const past = events.filter(e => e.start.slice(0, 10) < today)
  const years = [...new Set(past.map(e => e.year))]

  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Events">
        <p className="lede">
          Community rides, meetings, rallies and celebrations since 2022. What's coming up is also on
          the <Link to="/calendar">calendar</Link>.
        </p>
        {years.length > 1 && (
          <nav className={css.years} aria-label="Years">
            {upcoming.length > 0 && <a href="#upcoming">Upcoming</a>}
            {years.map(y => <a key={y} href={`#y${y}`}>{y}</a>)}
          </nav>
        )}
      </PageHeader>
      {upcoming.length > 0 && (
        <section id="upcoming" className={`container section ${css.year}`}>
          <h2 className="display display-48">Upcoming</h2>
          <ol className={css.rows}>
            {upcoming.map(e => (
              <li key={e.slug} className={css.row}>
                <span className={css.date}>{e.day}{e.time && <><br />{e.time}</>}</span>
                <div className={css.main}>
                  <Link to={e.path} className={css.title}>{e.title}</Link>
                  {e.place && <span className={css.place}>{e.place}</span>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
      {years.map(year => (
        <section key={year} id={`y${year}`} className={`container section ${css.year}`}>
          <h2 className="display display-48">{year}</h2>
          <ol className={css.rows}>
            {groups(past.filter(e => e.year === year)).map(g => g.events.length > 1
              ? <SeriesRow key={g.events[0].slug} group={g} />
              : <EventRow key={g.events[0].slug} event={g.events[0]} />)}
          </ol>
        </section>
      ))}
    </div>
  )
}
