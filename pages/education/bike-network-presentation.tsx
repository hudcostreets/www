import EmbedFrame from '../../components/EmbedFrame'
import PageHeader from '../../components/PageHeader'
import { cyclingNetworkSlides } from './slides'

export default function BikeNetworkPresentation() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }, { label: 'Education', path: '/education' }]} title="Benefits of a cycling network" />
      <section className="container section">
        <EmbedFrame src={cyclingNetworkSlides} title="Benefits of a cycling network (slides)" ratio="16 / 9" />
      </section>
    </div>
  )
}
