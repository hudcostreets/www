import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'
import { ExternalButton } from './parts'
import css from './paterson-plank-road.module.scss'

const PDF = '/docs/PatersonPlank_HCVZ.pdf'

const asks = [
  'Commit to cycling infrastructure.',
  'Eliminate one of the two northbound motor vehicle lanes between Harrison Street and Mountain Road, and replace it with a protected bike lane.',
  'Consider eliminating the northbound unsignalized left turn lane into Cliffs Lofts.',
  'Avoid the proposed concrete Jersey barriers, and consider high-visibility delineators.',
  'Replace the proposed northbound parking between Congress and Manhattan, which does not exist today, with a two-way cycle track.',
  'Narrow travel lanes to a maximum of 11 feet, and expand the adjacent sidewalk to create a section of multi-use path through the intersection.',
]

export default function PatersonPlankRoad() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Paterson Plank Road">
        <p className="lede">
          Paterson Plank Road (CR 681), from Harrison Street in Hoboken to Manhattan Avenue in Union City.
        </p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/ppr-location-map.jpg"
          alt="Paterson Plank Road (CR 681) project location map, from Harrison Street in Hoboken to Manhattan Ave and the S Wing Viaduct in Union City"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              Improvements to this dangerous corridor -- which has suffered at least nine fatal crashes since 2013,
              including a pedestrian in 2013 and a cyclist in 2019 -- are welcome, but the current proposal falls far
              short of what is needed to protect vulnerable road users, namely people walking and biking on and across
              Paterson Plank Road.
            </p>
          </Step>
          <Step title="What’s proposed">
            <div className={css.pdf}>
              <object
                data={PDF}
                type="application/pdf"
                aria-label="Paterson Plank Road Hudson County Vision Zero proposal (PDF)"
              >
                <p className={css.fallback}>
                  Your browser can't show the PDF here. <a href={PDF} target="_blank" rel="noreferrer">Open the proposal (PDF) ↗</a>
                </p>
              </object>
            </div>
            <div className={css.buttons}>
              <ExternalButton href={PDF}>Open full PDF ↗</ExternalButton>
              <ExternalButton href={PDF} ghost download>Download</ExternalButton>
            </div>
          </Step>
          <Step title="Our grade">
            <Grade letter="C-">
              <p className="prose">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <ol className={css.asks}>
              {asks.map((ask, i) => (
                <li key={i}>
                  <span className={css.num}>{i + 1}</span>
                  <span className={css.ask}>{ask}</span>
                </li>
              ))}
            </ol>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
