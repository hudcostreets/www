import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function Route139() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Fix Route 139">
        <p className="lede">
          Route 139 Upper is a state highway that divides two densely-populated pedestrian-centered neighborhoods in
          Jersey City: Journal Square and The Heights.
        </p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/route139-project-hero.jpg"
          alt="Project 139: aerial view of the Route 139 overpass and the surrounding intersection in Jersey City, with the Hudson County Complete Streets logo"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              Route 139 upper was mean to give greater access from the Pulaski skyway directly to the Holland Tunnel, but
              divided the Heights from Journal Square in the process. This Highway acts as a barrier between different
              Jersey City neighborhoods, and a danger to pedestrians and cyclists trying to cross it.
            </p>
          </Step>
          <Step title="What’s proposed">
            <p className="prose">Nothing!</p>
            <p className="prose">
              Despite development along the Southern Perimeter of 139, and the adjacent Bergen Arches , there have been no
              concrete efforts for safety improvements along 139.
            </p>
          </Step>
          <Step title="Our grade">
            <Grade letter="?">
              <p className="prose">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
                dolore magna aliqua.
              </p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <p className="prose">
              Curb extensions, pedestrian refuges, a <i>protected</i> bike lane, lit pedestrian crossings, and reduction
              of lane widths would all be favorable to the current condition of the road.
            </p>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
