import ActionNetworkLetter from '../../components/ActionNetworkLetter'
import PageHeader from '../../components/PageHeader'

export default function FixJfkBlvdAction() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: '#FixJFKBlvd', path: '/fixjfkblvd' }]} title="Take action">
        <p className="lede">Sign the petition: yes to #FixJFKBlvd and a Hudson County busway.</p>
      </PageHeader>
      <section className="container section">
        <ActionNetworkLetter kind="petition" slug="yes-to-fixjfkblvd-and-a-hudson-county-busway" />
      </section>
    </div>
  )
}
