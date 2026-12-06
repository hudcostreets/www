import PageHeader from '../components/PageHeader'
import css from './our-story.module.scss'

const foundingDonors = [
  'Chris Adair',
  'Kevin Bing',
  'Beatriz Bofill',
  'Tony Borelli',
  'Linda Collins',
  'Jimmy Lee',
  'Kevin Murphy',
  'Talya Schwartz',
  'James Solomon',
  'Steve Vaccaro',
  'James Vance',
  'Ryan Williams',
]

export default function OurStory() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Our story" current="Our Story" />

      <section className={`container section ${css.story}`}>
        <div className={css.text}>
          <p>
            Hudson County Complete Streets began in 2021 as Bike Hudson County, comprised of the city-based bike groups
            Bike Hoboken, Bike JC, WeeBiken, Bike North Bergen, and Bici UC.
          </p>
          <p>
            Early attempts at landing protected bike lanes in North Hudson municipalities showed us that bike lanes were
            only part of the solution and needed to be paired with transit.
            <br />
            As a result, Hudson County Complete Streets was born.
          </p>
          <p>
            We now advocate for public transit, bicycle infrastructure, & safety projects throughout Hudson County. This
            means working with elected officials at all levels, public transportation agencies, partner organizations,
            and community members to land infrastructure and policy improvements that create a happier, healthier, and
            better-connected Hudson County.
          </p>
        </div>
        <div className={css.photos}>
          <img
            src="/images/early-hudco-ride.jpg"
            alt="An early HudCo BikeCo group ride: a dozen riders with bikes and potted plants beside a park pond, October 2022"
            loading="lazy"
          />
          <img
            src="/images/turnpike-trap-rally.jpg"
            alt="HCCS members and residents holding signs against highway widening at a press conference in Jersey City Hall council chambers"
            loading="lazy"
          />
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Founding donors</h2>
        <ul className={css.donors}>
          {foundingDonors.map(name => <li key={name}>{name}</li>)}
        </ul>
      </section>
    </div>
  )
}
