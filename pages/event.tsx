import { Link, type LoaderFunctionArgs, useLoaderData } from 'react-router'
import Markdown from '../components/Markdown'
import PageHeader from '../components/PageHeader'
import type { PageHandle } from '../components/site'
import type { ContentPage, EventMeta, Place } from '../src/content-types'
import NotFound from './not-found'
import css from './post.module.scss'

type Data = ContentPage<EventMeta> | null

/** One chunk per event body, loaded only on that event's page. */
const bodies = import.meta.glob<ContentPage<EventMeta>>('../content/events/*.md', { import: 'default' })

export async function loader({ params }: LoaderFunctionArgs): Promise<Data> {
  const load = bodies[`../content/events/${params.slug}.md`]
  return load ? load() : null
}

export const handle: PageHandle<Data> = {
  title: data => data?.meta.title,
  description: data => data?.meta.description,
}

function directions(p: Place): string {
  const q = [p.name, p.address].filter(Boolean).join(', ') || `${p.lat},${p.lng}`
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
}

export default function Event() {
  const page = useLoaderData() as Data
  if (!page) return <NotFound />
  const { meta, html } = page
  const loc = meta.location
  return (
    <div className="page">
      <PageHeader
        crumbs={[{ label: 'Events', path: '/events' }]}
        current={meta.title}
        title={<span className={css.title}>{meta.title}</span>}
      >
        <dl className={css.facts}>
          <div>
            <dt>When</dt>
            <dd>{meta.date}{meta.time && <><br />{meta.time}</>}</dd>
          </div>
          {loc && (
            <div>
              <dt>Where</dt>
              <dd>
                {loc.name && <>{loc.name}<br /></>}
                {loc.address && <>{loc.address}<br /></>}
                <a href={directions(loc)} target="_blank" rel="noreferrer">Directions ↗</a>
              </dd>
            </div>
          )}
        </dl>
      </PageHeader>
      <section className={`container section ${css.body}`}>
        {meta.image && !html.includes(meta.image) && <img className={css.image} src={meta.image} alt="" />}
        {html && <Markdown html={html} />}
        <Link to="/events" className="arrow-link">← All events</Link>
      </section>
    </div>
  )
}
