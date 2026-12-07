import { Link } from 'react-router'
import EmbedFrame from '../../components/EmbedFrame'
import PageHeader from '../../components/PageHeader'
import { Row, RowList, RowTitle } from '../../components/RowList'
import { completeStreetsSlides } from './slides'

const documentaries = [
  { title: 'The Street Project', href: 'https://www.thestreetproject.com', stream: { label: 'Stream on YouTube', href: 'https://www.youtube.com/watch?v=QjseFSvqwBY' } },
  { title: 'Together We Cycle', href: 'https://togetherwecycle.eu', stream: { label: 'Stream on Vimeo', href: 'https://vimeo.com/ondemand/togetherwecycle' } },
]

export default function Education() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="What are Complete Streets?">
        <p className="lede">Our slides are available for public education.</p>
      </PageHeader>
      <section className="container section">
        <EmbedFrame src={completeStreetsSlides} title="What are Complete Streets? (slides)" ratio="16 / 9" />
      </section>
      <section className="container section">
        <h2 className="display display-56 green">Presentations</h2>
        <RowList ruled>
          <Row head={<div className="display display-32"><Link to="/education/cs-presentation">Learn about Complete Streets →</Link></div>} />
          <Row head={<div className="display display-32"><Link to="/education/bike-network-presentation">Learn about Cycling Networks →</Link></div>} />
        </RowList>
      </section>
      <section className="container section">
        <h2 className="display display-56 green">Documentaries</h2>
        <p className="prose">Watch some of our favorite video documentaries on safe streets and transportation.</p>
        <RowList ruled>
          {documentaries.map(d => (
            <Row key={d.title} head={<RowTitle href={d.href}>{d.title}</RowTitle>}>
              <a href={d.stream.href} target="_blank" rel="noreferrer">{d.stream.label} ↗</a>
            </Row>
          ))}
        </RowList>
      </section>
    </div>
  )
}
