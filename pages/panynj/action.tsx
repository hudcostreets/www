import ActionNetworkLetter from '../../components/ActionNetworkLetter'
import PageHeader from '../../components/PageHeader'

export default function PanynjAction() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: 'A Better PATH', path: '/a-better-path' }]} title="Take action">
        <p className="lede">Send a letter asking the Port Authority to prioritize PATH frequency, expansion and better service in its budget.</p>
      </PageHeader>
      <section className="container section">
        <ActionNetworkLetter slug="port-authority-2025-budget-prioritize-frequency-expansion-and-better-service" />
      </section>
    </div>
  )
}
