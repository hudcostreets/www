import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function ClayBridgeStBridges() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Clay & Bridge St. Bridges">
        <p className="lede">
          The Clay Street and Bridge Street bridges over the Passaic River, connecting Newark with East Newark and
          Harrison.
        </p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/clay-bridge-map.jpg"
          alt="Aerial map of the Passaic River between Newark and Harrison, marking the Clay St. Bridge to the north and the Bridge St. Bridge to the south"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              These two bridges connect Hudson to Essex through Harrison and Newark. They're popular routes for Devils and
              Red Bulls fans going to see a game on foot, and for residents to spend a day at their neighbor's across the
              Passiac River.
            </p>
            <p className="prose">They are both beyond their lifespan, and will each be rebuilt.</p>
          </Step>
          <Step title="What’s proposed">
            <Figure
              src="/images/clay-bridge-sections.jpg"
              alt="Existing and proposed cross-sections. Existing: 59 feet 11 inches out to out, two 18-foot-4-inch lanes, 9-foot-2-inch sidewalks. Proposed: 68 feet out to out, 8 feet wider, with three 12-foot travel lanes, 6-foot shoulders, and 8-foot sidewalks."
            />
            <Figure
              src="/images/bridge-st-sections.png"
              alt="Bridge Street Bridge typical sections. Existing: 59 feet out to out, two 19-foot-6-inch lanes, 8-foot-3-inch sidewalks. Proposed: 80 feet out to out, four 12-foot lanes, 8-foot shoulders, 6-foot sidewalks."
              caption="Bridge Street Bridge typical sections, NJTPA draft, November 2019."
            />
            <p className="prose">For Clay St Bridge, there has been one lane and two shoulders added.</p>
            <p className="prose">For Bridge St Bridge, there are two lanes and two shoulders being added.</p>
            <p className="prose">
              Each project is removing protective barriers to protect pedestrians and adds nothing for cyclists.
            </p>
          </Step>
          <Step title="Our grade">
            <Grade letter="F">
              <p className="prose">
                These designs deliver nothing for cyclists, and actually reduce the amount of space for pedestrians. This
                is simply not a Vision Zero project, it's a car-centric project.
              </p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <p className="prose">
              We would love to see the projects include protected bike lanes and expanded pedestrian paths. These could
              be concentrated on one side, or split on each side of the bridge.
            </p>
            <p className="prose">We would like the number of car lanes to remain at one each direction.</p>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
