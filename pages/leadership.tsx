import { InfoCard, InfoCards, InfoText } from '../components/InfoCards'
import PageHeader from '../components/PageHeader'
import css from './leadership.module.scss'

interface Person {
  name: string
  role: string
  email: string
  photo?: string
  /** `object-position` for the photo's square crop, when the default center crop cuts badly. */
  focus?: string
}

const team: Person[] = [
  { name: 'Johan Andrade', role: 'President', email: 'johan@hudcostreets.org', photo: 'team-johan-andrade.jpg' },
  { name: 'Talya Schwartz', role: 'Vice President', email: 'talya@hudcostreets.org' },
  { name: 'Ryan Williams', role: 'Secretary', email: 'ryanw@hudcostreets.org' },
  { name: 'James Vance', role: 'Treasurer', email: 'jimv@hudcostreets.org' },
  { name: 'Emmanuelle Morgen', role: 'Co-founder & Trustee', email: 'emmanuelle@hudcostreets.org', photo: 'team-emmanuelle-morgen.jpg' },
  { name: 'James Lee', role: 'Trustee', email: 'jimmy@hudcostreets.org', photo: 'team-james-lee.jpg' },
  { name: 'Clayton Lane', role: 'Trustee', email: 'clayton@hudcostreets.org', photo: 'team-clayton-lane.jpg' },
  { name: 'Ayla Schermer', role: 'Trustee', email: 'ayla@hudcostreets.org', photo: 'team-ayla-schermer.jpg' },
  { name: 'Tony Borelli', role: 'Trustee', email: 'tony@hudcostreets.org' },
  { name: 'Beatriz Bofill', role: 'Trustee', email: 'beatriz@hudcostreets.org', photo: 'team-beatriz-bofill.jpg', focus: '50% 30%' },
  { name: 'John Reichman', role: 'Trustee', email: 'john@hudcostreets.org' },
  { name: 'Jack McKee', role: 'Interim Executive Director', email: 'jack@hudcostreets.org', photo: 'team-jack-mckee.jpg' },
]

const advisoryBoard = ['Ron Bautista', 'Kevin Bing', 'Andy Kaplan', 'Stephanie Martinez']

const emeritus = ['Chris Adair, Co-founder', 'Ryan Emge, Co-founder', 'Matthew Graham, Co-founder', 'Cara Nasello']

function Names({ names }: { names: string[] }) {
  return <InfoText>{names.map((n, i) => <span key={n}>{i > 0 && <br />}{n}</span>)}</InfoText>
}

export default function Leadership() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Leadership" />

      <section className="container section">
        <h2 className="display display-56 green">Staff & board</h2>
        <div className={css.team}>
          {team.map(p => (
            <div key={p.email} className={css.person}>
              {p.photo
                ? (
                  <div className={css.photo}>
                    <img src={`/images/${p.photo}`} alt={p.name} style={p.focus ? { objectPosition: p.focus } : undefined} loading="lazy" />
                  </div>
                )
                : <div className={`${css.photo} ${css.noPhoto}`} />}
              <div className={`display ${css.name}`}>{p.name}</div>
              <div className={css.role}>{p.role}</div>
              <a href={`mailto:${p.email}`} className={css.email}>{p.email}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <InfoCards columns={2}>
          <InfoCard title="Advisory board">
            <Names names={advisoryBoard} />
          </InfoCard>
          <InfoCard title="Emeritus">
            <Names names={emeritus} />
          </InfoCard>
        </InfoCards>
      </section>
    </div>
  )
}
