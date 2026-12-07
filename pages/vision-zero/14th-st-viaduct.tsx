import { Link } from 'react-router'
import Callout from '../../components/Callout'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import css from './14th-st-viaduct.module.scss'
import { visionZeroCrumbs } from './crumbs'
import { StatRow } from './parts'

const PETITION = '/viaduct/action'

const stats = [
  { value: '6,000+', label: 'pedestrians a day' },
  { value: '600', label: 'cyclists a day' },
  { value: '32.3', label: 'crashes a year at 14th & Willow' },
  { value: '750+', label: 'petition signatures' },
]

const supporters = [
  {
    town: 'Union City',
    letter: '/docs/viaduct/los-stack.pdf',
    resolution: '/docs/viaduct/2023-10-03-union-city-resolution.pdf',
  },
  {
    town: 'Hoboken',
    letter: '/docs/viaduct/los-bhalla.pdf',
    resolution: '/docs/viaduct/2023-08-23-hoboken-resolution-23-764.pdf',
  },
  {
    town: 'Jersey City',
    letter: '/docs/viaduct/los-fulop.pdf',
    resolution: '/docs/viaduct/2023-12-13-jersey-city-resolution-23-912.pdf',
  },
]

export default function FourteenthStViaduct() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="14th St. Viaduct">
        <p className="lede">
          The 14th Street Viaduct is a ¼-mile county road that connects the densely populated and growing towns of
          Hoboken, Jersey City Heights and Union City. Conditions on the viaduct are hostile and unacceptable for the
          more than 6000 pedestrians and 600 cyclists who travel this route daily.
        </p>
        <Link to={PETITION} className="pill">Sign the petition</Link>
      </PageHeader>

      <StatRow stats={stats} />

      <section className="container section">
        <Callout
          label="May 2025 · Win"
          title="County moving ahead with 14th Street Viaduct path"
          link={{ href: 'https://www.hcnj.us/blog/2025/05/22/15886/', label: 'Official press release →' }}
        >
          On May 22nd, County Executive Craig Guy announced that Hudson County will award a contract to design and
          build a shared use path on the 14th Street Viaduct.
        </Callout>
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              In 2022, the county added a guardrail to the sidewalk and during construction, inadvertently created a
              protected multi-use lane that people on bikes and scooters were using as a safe place to travel for eight
              weeks.
            </p>
            <div className={css.aerial}>
              <img
                src="/images/viaduct-aerial.jpg"
                alt="Aerial view of the 14th Street Viaduct looking east toward Manhattan, with temporary fencing along the sidewalk"
                loading="lazy"
              />
            </div>
          </Step>
          <Step title="What’s proposed">
            <p className="prose">
              On May 22nd, 2025, County Executive Craig Guy announced that Hudson County will award a contract to design
              and build a shared use path on the 14th Street Viaduct.
            </p>
          </Step>
          <Step title="Our grade">
            <Grade letter="A">
              <p className="prose">
                Tentatively, this project gets an A, but we're still waiting to see that the designs reflect what our
                campaign asked for
              </p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <p className="prose">
              There is ample space along the viaduct for a two-way cycle track; NACTO recommends 12 feet plus a 3 foot
              buffer.
            </p>
          </Step>
        </Steps>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Who's supporting this?</h2>
        <p className="prose">
          Union City, Jersey City, and Hoboken have shown their full support for a permanent safe and protected bike
          lane on the viaduct.
        </p>
        <div className={css.supporters}>
          {supporters.map(s => (
            <div key={s.town} className={css.supporter}>
              <div className={`display ${css.town}`}>{s.town}</div>
              <a href={s.letter} target="_blank" rel="noreferrer">Mayor support letter (PDF) →</a>
              <a href={s.resolution} target="_blank" rel="noreferrer">City council resolution (PDF) →</a>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className={css.cta}>
          <div className={css.ctaHead}>
            <div className={css.ctaKicker}>Ride or walk the viaduct?</div>
            <div className={`display ${css.ctaTitle}`}>A viaduct that works for all</div>
          </div>
          <div className={css.ctaBody}>
            <p>Take 1 minute to sign our petition for a permanent protected bike lane path on the 14th St. viaduct.</p>
            <Link to={PETITION} className={`pill light ${css.ctaButton}`}>Sign the petition</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
