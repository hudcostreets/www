import Callout from '../../components/Callout'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import css from './14th-st-viaduct.module.scss'
import { visionZeroCrumbs } from './crumbs'
import { ExternalButton, StatRow } from './parts'

const PETITION = 'https://hudcostreets.org/viaduct/action'

const stats = [
  { value: '6,000+', label: 'pedestrians a day' },
  { value: '600', label: 'cyclists a day' },
  { value: '32.3', label: 'crashes a year at 14th & Willow' },
  { value: '750+', label: 'petition signatures' },
]

const supporters = [
  {
    town: 'Union City',
    letter: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/635c790166a22724a41c513f/1667004673333/viaduct_stack_letter.pdf',
    resolution: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/66234d7fe2542b7b457aa31d/1713589631908/2023-10-03-Union-City-Commissioners-Agenda-22-Viaduct.pdf',
  },
  {
    town: 'Hoboken',
    letter: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/637466b5bc2d9e543ad945c1/1668572853202/Mayor+Bhalla+Letter+of+Support+Viaduct.pdf',
    resolution: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/66234d799bd8b54266486d76/1713589625819/2023-08-23+Hoboken+City+Council+23-764+Viaduct.pdf',
  },
  {
    town: 'Jersey City',
    letter: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/637466b0a225b71e01ee2c23/1668572848756/Mayor+Fulop+Support+Letter+Viaduct.pdf',
    resolution: 'https://static1.squarespace.com/static/610c434e7283f601f262d8bd/t/66234d829ce6db3dcb69125b/1713589635027/2023-12-13-JC-Res.+23-912-Viaduct.pdf',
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
        <ExternalButton href={PETITION}>Sign the petition</ExternalButton>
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
            <a href={PETITION} target="_blank" rel="noreferrer" className={`pill light ${css.ctaButton}`}>Sign the petition</a>
          </div>
        </div>
      </section>
    </div>
  )
}
