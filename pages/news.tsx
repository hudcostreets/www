import { Link } from 'react-router'
import news from 'virtual:content/news'
import PageHeader from '../components/PageHeader'
import css from './news.module.scss'

export default function News() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="News">
        <p className="lede">Press releases, statements and stories from Hudson County Complete Streets.</p>
      </PageHeader>
      <section className="container section">
        <ol className={css.grid}>
          {news.map(post => (
            <li key={post.slug}>
              <Link to={post.path} className={css.card}>
                <span className="eyebrow">{[post.categories?.[0], post.dateLabel].filter(Boolean).join(' · ')}</span>
                <span className={css.title}>{post.title}</span>
                {post.excerpt && post.excerpt !== post.title && <span className={css.excerpt}>{post.excerpt}</span>}
                <span className={css.more}>Read →</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
