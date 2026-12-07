import { Link, type LoaderFunctionArgs, useLoaderData } from 'react-router'
import Markdown from '../components/Markdown'
import PageHeader from '../components/PageHeader'
import type { PageHandle } from '../components/site'
import type { ContentPage, NewsMeta } from '../src/content-types'
import NotFound from './not-found'
import css from './post.module.scss'

type Data = ContentPage<NewsMeta> | null

/** One chunk per post body, loaded only on that post's page. */
const bodies = import.meta.glob<ContentPage<NewsMeta>>('../content/news/*.md', { import: 'default' })

export async function loader({ params }: LoaderFunctionArgs): Promise<Data> {
  const load = bodies[`../content/news/${params.slug}.md`]
  return load ? load() : null
}

export const handle: PageHandle<Data> = {
  title: data => data?.meta.title,
  description: data => data?.meta.description,
}

export default function NewsPost() {
  const page = useLoaderData() as Data
  if (!page) return <NotFound />
  const { meta, html } = page
  return (
    <div className="page">
      <PageHeader
        crumbs={[{ label: 'News', path: '/news' }]}
        current={meta.categories?.[0] ?? 'Post'}
        title={<span className={css.title}>{meta.title}</span>}
      >
        <p className={css.byline}>
          {meta.dateLabel}
          {meta.author && <> · {meta.author}</>}
        </p>
      </PageHeader>
      <section className={`container section ${css.body}`}>
        {meta.image && !html.includes(meta.image) && <img className={css.image} src={meta.image} alt="" />}
        {html && <Markdown html={html} />}
        <Link to="/news" className="arrow-link">← All news</Link>
      </section>
    </div>
  )
}
