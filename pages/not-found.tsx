import { Link } from 'react-router'

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: 'var(--section-gap)' }}>
      <h1 className="display display-88">Page not found</h1>
      <p className="lede" style={{ marginTop: 24 }}>
        That page isn't here. Try the <Link to="/">home page</Link> or the <Link to="/sitemap">sitemap</Link>.
      </p>
    </div>
  )
}
