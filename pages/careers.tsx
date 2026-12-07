import Figure from '../components/Figure'
import PageHeader from '../components/PageHeader'

export default function Careers() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Careers">
        <p className="lede">Open positions: no current openings.</p>
      </PageHeader>
      <section className="container section">
        <Figure src="/images/careers/careers.jpg" alt="HCCS volunteers talking with a resident at an outreach tent" large />
      </section>
    </div>
  )
}
