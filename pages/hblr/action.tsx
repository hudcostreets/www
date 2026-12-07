import ActionNetworkLetter from '../../components/ActionNetworkLetter'
import PageHeader from '../../components/PageHeader'

export default function HblrAction() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: 'Better Light Rail', path: '/better-light-rail' }]} title="Take action">
        <p className="lede">Send a letter asking NJ TRANSIT to improve light rail service in Hudson County.</p>
      </PageHeader>
      <section className="container section">
        <ActionNetworkLetter slug="nj-transit-improve-the-light-rail-service-in-hudson-county" />
      </section>
    </div>
  )
}
