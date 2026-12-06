import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'
import { ExternalButton } from './parts'

export default function WillowAvenue() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Hoboken: Willow Avenue">
        <p className="lede">Willow Avenue in Hoboken, from 11th Street to 16th Street.</p>
        <ExternalButton ghost href="https://hoboken-willow-avenue-tap-cityofhoboken.hub.arcgis.com/">
          City of Hoboken project page ↗
        </ExternalButton>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/hoboken-willow-map.jpg"
          alt="Willow Avenue project area map, 11th to 16th Street, with bus stops, redevelopment areas, and injury crashes 2019–2021"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex
              ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
              fugiat nulla pariatur.
            </p>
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
