import { InfoCard, InfoCards, InfoText } from '../components/InfoCards'
import PageHeader from '../components/PageHeader'
import { Row, RowList, RowTitle } from '../components/RowList'
import Stats from '../components/Stats'
import css from './membership.module.scss'

/** Zeffy membership sign-up. */
const JOIN = 'https://www.zeffy.com/ticketing/6d696231-bc60-4f3e-8ed0-dd9ca8a743d0'

const faq = [
  {
    q: 'What is a membership?',
    a: 'A membership is for anyone that believes Hudson County can be a better place! Join our community of changemakers, helping build safe streets that are accessible and equitable for every person in Hudson County.',
  },
  {
    q: 'How does membership help support HudCoStreets?',
    a: 'When you make a membership commitment to HudCoStreets, either once or as a recurring gift, you tell the world that our shared mission for the future of Hudson County is important. Membership also helps us demonstrate our grassroots strength, secure grants, hire staff and connect you to the best resources for changing our county.',
  },
  {
    q: 'Do I get a membership card?',
    a: 'When you purchase a membership you will receive a digital card that can be printed from Zeffy.',
  },
]

export default function Membership() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Membership">
        <p className="lede">Help shape Hudson County’s future!</p>
        <a href={JOIN} target="_blank" rel="noreferrer" className="pill">Become a member</a>
      </PageHeader>

      <section className="container section">
        <InfoCards>
          <InfoCard title="Impact">
            <InfoText>Power advocacy for better walking, biking and public transit.</InfoText>
          </InfoCard>
          <InfoCard title="Community">
            <InfoText>Join like-minded people from across Hudson County who support safe, sustainable, and equitable streets.</InfoText>
          </InfoCard>
          <InfoCard title="Benefits">
            <InfoText>Take advantage of special invites to meet other community members.</InfoText>
          </InfoCard>
        </InfoCards>
      </section>

      <section className="container section">
        <Stats stats={[{ value: '147', label: 'members and counting' }, { value: '501(c)(3)', label: 'EIN 880571052' }]} />
      </section>

      <section className="container section">
        <h2 className="display display-56 green">FAQ</h2>
        <RowList ruled>
          {faq.map(({ q, a }) => <Row key={q} head={<RowTitle>{q}</RowTitle>}>{a}</Row>)}
        </RowList>
      </section>

      <section className="container section">
        <div className={css.band}>
          <div className={css.bandHead}>
            <div className={css.kicker}>Join today</div>
            <h2 className={`display ${css.bandTitle}`}>Help shape Hudson County’s future</h2>
          </div>
          <div className={css.bandBody}>
            <p>
              Membership helps us demonstrate our grassroots strength, secure grants, hire staff and connect you to the
              best resources for changing our county.
            </p>
            <a href={JOIN} target="_blank" rel="noreferrer" className={`pill light ${css.bandButton}`}>Become a member</a>
          </div>
        </div>
      </section>
    </div>
  )
}
