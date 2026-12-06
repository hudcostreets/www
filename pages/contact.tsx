import { InfoCard, InfoCards, InfoText } from '../components/InfoCards'
import PageHeader from '../components/PageHeader'

export default function Contact() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Contact" />
      <section className="container section">
        <InfoCards columns={2}>
          <InfoCard title="General">
            <InfoText><a href="mailto:info@hudcostreets.org">info@hudcostreets.org</a></InfoText>
          </InfoCard>
          <InfoCard title="Sponsorship & partnership">
            <InfoText><a href="mailto:board@hudcostreets.org">board@hudcostreets.org</a></InfoText>
          </InfoCard>
          <InfoCard title="Press">
            <InfoText>Jack McKee<br /><a href="mailto:jack@hudcostreets.org">jack@hudcostreets.org</a></InfoText>
          </InfoCard>
          <InfoCard title="Join our Slack">
            <InfoText>Organize and collaborate with volunteers.</InfoText>
            <a href="https://forms.gle/3n6ZqSXi7cb49kfy6" target="_blank" rel="noreferrer" className="arrow-link">Request an invite →</a>
          </InfoCard>
        </InfoCards>
      </section>
    </div>
  )
}
