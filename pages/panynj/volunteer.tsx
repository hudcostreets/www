import PageHeader from '../../components/PageHeader'
import TallyForm from '../../components/TallyForm'

export default function PanynjVolunteer() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: 'A Better PATH', path: '/a-better-path' }]} title="Volunteer">
        <p className="lede">Sign up to canvass for the PATH campaign.</p>
      </PageHeader>
      <section className="container section">
        <TallyForm id="w2OQdg" title="PATH campaign canvassing sign-up" />
      </section>
    </div>
  )
}
