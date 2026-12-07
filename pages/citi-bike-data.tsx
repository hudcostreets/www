import EmbedFrame from '../components/EmbedFrame'
import PageHeader from '../components/PageHeader'

export default function CitiBikeData() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Data', path: '/data' }]} title="Visualizing Citi Bike trips by station">
        <p className="lede">
          Highlight a data point to see how many trips were taken from that station and to which destination.
          Source: <a href="https://ctbk.dev" target="_blank" rel="noreferrer">Neighbor Ryan Citi Bike Data</a>.
        </p>
      </PageHeader>
      <section className="container section">
        <EmbedFrame src="https://ctbk.dev/stations" title="Citi Bike trips by station (ctbk.dev)" height="clamp(560px, 70vw, 820px)" />
      </section>
    </div>
  )
}
