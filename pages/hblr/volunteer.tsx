import PageHeader from '../../components/PageHeader'
import TallyForm from '../../components/TallyForm'

export default function HblrVolunteer() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: 'Better Light Rail', path: '/better-light-rail' }]} title="Volunteer">
        <p className="lede">Sign up to volunteer with the Better Light Rail campaign.</p>
      </PageHeader>
      <section className="container section">
        <TallyForm id="LZVgPG" title="Better Light Rail volunteer form" />
      </section>
    </div>
  )
}
