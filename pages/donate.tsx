import { InfoCard, InfoCards, InfoText } from '../components/InfoCards'
import PageHeader from '../components/PageHeader'

// HCCS's Zeffy donation form (what the current hudcostreets.org/donate page's button opens).
const DONATE = 'https://www.zeffy.com/donation-form/f73f6a0c-1dd9-4583-91b8-0e08fa8e8488'

export default function Donate() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Support' }]} title="Donate">
        <p className="lede">
          Your donation allows Hudson County Complete Streets to harness the power of grassroots organizing to make our
          streets safer, more livable, and more vibrant for all people in Hudson County.
        </p>
        <a href={DONATE} target="_blank" rel="noreferrer" className="pill">Donate now</a>
      </PageHeader>
      <section className="container section">
        <InfoCards>
          <InfoCard title="Give once">
            <InfoText>A one-time gift of any size.</InfoText>
          </InfoCard>
          <InfoCard title="Give monthly">
            <InfoText>Become an HCCS Member for as little as $5/month.</InfoText>
          </InfoCard>
          <InfoCard title="Tax-deductible">
            <InfoText>Hudson County Complete Streets is a registered 501(c)(3). EIN 880571052.</InfoText>
          </InfoCard>
        </InfoCards>
      </section>
    </div>
  )
}
