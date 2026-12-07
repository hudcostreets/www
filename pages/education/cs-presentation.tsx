import EmbedFrame from '../../components/EmbedFrame'
import PageHeader from '../../components/PageHeader'
import { completeStreetsSlides } from './slides'

export default function CompleteStreetsPresentation() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }, { label: 'Education', path: '/education' }]} title="What are Complete Streets?" />
      <section className="container section">
        <EmbedFrame src={completeStreetsSlides} title="What are Complete Streets? (slides)" ratio="16 / 9" />
      </section>
    </div>
  )
}
