import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'
import { ExternalButton } from './parts'

export default function JfkBlvdRoute139() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="JFK Blvd: Route 139 to Secaucus Rd">
        <p className="lede">John F. Kennedy Boulevard (CR 501) in Jersey City, from Route 139 to Secaucus Road.</p>
        <ExternalButton
          ghost
          href="https://hudson-county-safety-improvement-njtpa.hub.arcgis.com/pages/e161d1c014af47d7879b6474164f8379"
        >
          Hudson County project page ↗
        </ExternalButton>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/jfk-139-secaucus-map.jpg"
          alt="Map of JFK Boulevard (CR 501) in Jersey City from Route 139 to Secaucus Road"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">JFK Blvd is among the county's most dangerous roads</p>
          </Step>
          <Step title="What’s proposed">
            <p className="prose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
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
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
