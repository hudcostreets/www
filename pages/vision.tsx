import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import css from './vision.module.scss'

const MAP = '/images/vision-transit-future-v3.jpg'
const MAP_ALT = 'North Jersey Transit Future map showing existing and proposed light rail, PATH, bus rapid transit, regional rail and Gateway projects across Hudson, Essex, Bergen and Passaic counties, with Hudson County bus priority areas shaded. Designed by Kara Fischer.'

const advocacy = [
  {
    title: 'Bike infrastructure',
    text: 'Riding to transit works when there\'s a safe way to get there and a safe place to leave your bike. These things make cycling a practical first and last mile solution for transit riders.',
  },
  {
    title: 'Safe streets',
    text: 'Streets designed so people walking, biking and rolling can safetly get where they’re going, and drivers can drive without stress. We push the county and its cities to commit to Vision Zero and fix their most dangerous corridors.',
  },
  {
    title: 'Public transit',
    text: 'Frequent, reliable PATH, light rail and bus service that connects every Hudson County neighborhood, so getting around never depends on owning a car.',
  },
]

const reasons = [
  'It\'s the most densely populated county in New Jersey, containing the four most densely populated cities in the nation: Guttenberg, Union City, West New York and Hoboken.',
  'It offers public transportation by means of rail, light rail, bus, jitney, subway, and ferry.',
  'It\'s currently hosting the nation\'s largest infrastructure project, the Gateway Program.',
  'It contains NJ Transit\'s largest interchange at Secaucus.',
]

export default function Vision() {
  const [mapOpen, setMapOpen] = useState(false)
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Our vision" current="Vision" />

      <section className="container section">
        <div className={css.split}>
          <div className={css.column}>
            <h2 className="display display-64 green">The future we believe in</h2>
            <p className="prose">
              Hudson County is the most densely populated county in New Jersey, yet many of its neighborhoods still
              struggle to access viable transportation. The future we're fighting for is a thoroughly interconnected
              region where light rail reaches north into Bergen County and west to Newark, PATH runs to Newark Airport,
              and bus rapid transit links every neighborhood that rail can’t.
            </p>
            <p className="prose">
              This map shows that network: the lines and stations we’re fighting for, built on the service Hudson County
              already has.
            </p>
          </div>
          <div className={css.mapColumn}>
            <button
              type="button"
              className={`${css.mapButton} ${mapOpen ? css.mapButtonOpen : ''}`}
              onClick={() => setMapOpen(open => !open)}
              aria-label={mapOpen ? 'Hide the enlarged transit map' : 'Enlarge the transit map'}
              aria-expanded={mapOpen}
              aria-controls="vision-map"
            >
              <img src={MAP} alt={MAP_ALT} />
            </button>
            <div className={css.mapLabel}>{mapOpen ? 'Hide enlarged map ↑' : 'Click to enlarge'}</div>
          </div>
        </div>
        {mapOpen && (
          <div id="vision-map" className={css.bigMap}>
            <img src={MAP} alt={`Enlarged view: ${MAP_ALT}`} />
            <div className={css.bigMapCaption}>
              <span>North Jersey Transit Future. Map by Kara Fischer.</span>
              <a href={MAP} target="_blank" rel="noreferrer">Open full size ↗</a>
            </div>
            <button type="button" className={css.close} onClick={() => setMapOpen(false)} aria-label="Close enlarged map">×</button>
          </div>
        )}
      </section>

      <section className="container section">
        <figure className={css.wide}>
          <div className={css.photo}>
            <img
              src="/images/vision-bikes-on-platform.jpg"
              alt="Eight people standing with their bikes on a train station platform beside an NJ Transit train, under a steel and glass train shed"
              loading="lazy"
            />
          </div>
          <figcaption>HCCS: where transit and micromobility meet</figcaption>
        </figure>
      </section>

      <section className={`container section ${css.pair}`}>
        <div className={css.statement}>
          <h3 className="display display-40 green">Our mission</h3>
          <p className="prose">
            We advocate for better transportation on behalf of residents, visitors, and businesses throughout Hudson
            County. That means pushing government and public agencies to deliver reliable transit, more bike lanes, and
            safer streets for pedestrians.
          </p>
        </div>
        <div className={css.statement}>
          <h3 className="display display-40 green">Our vision</h3>
          <p className="prose">
            Our vision is that of a Hudson County that allows people to safely, quickly, and affordably get around
            without being forced into car ownership. A Bayonne resident can get to North Bergen as easily as someone in
            Trenton can get to New York City.
          </p>
        </div>
      </section>

      <section className="container section">
        <div className={css.split}>
          <div className={css.column}>
            <h2 className="display display-64 green">We advocate for</h2>
            <ol className={css.advocacy}>
              {advocacy.map((a, i) => (
                <li key={a.title}>
                  <div className={`display ${css.number}`} aria-hidden="true">{i + 1}</div>
                  <div className={css.advocacyBody}>
                    <h3 className={`display ${css.advocacyTitle}`}>{a.title}</h3>
                    <p>{a.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className={css.photo}>
            <img
              src="/images/vision-advocate-collage.jpg"
              alt="Three stacked photos: a green two-way protected bike lane beside a street, a van stopped across a crosswalk while a pedestrian waits at the corner, and a light rail train at the Exchange Place platform"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Why Hudson County needs committed transportation advocacy</h2>
        <div className={css.split}>
          <ul className={css.reasons}>
            {reasons.map(r => <li key={r}>{r}</li>)}
          </ul>
          <div className={css.column}>
            <div className={css.photo}>
              <img
                src="/images/path-rally-2025.jpg"
                alt="Riders holding signs reading Better Service Now and Peak Hours Are All Hours behind an A Better PATH banner at a May 2025 rally"
                loading="lazy"
              />
            </div>
            <div className={css.photo}>
              <img
                src="/images/turnpike-trap-speaker-rally.jpg"
                alt="A speaker in a Hudson County Complete Streets shirt addresses a rally, with supporters behind her holding a banner reading No to Turnpike Widening, Yes to Mass Transit and signs including Fight For Our Future"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
