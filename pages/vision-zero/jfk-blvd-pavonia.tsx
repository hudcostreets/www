import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function JfkBlvdPavonia() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="JFK Blvd: Pavonia to St. Paul’s">
        <p className="lede">
          John F. Kennedy Boulevard (CR 501) in Jersey City, from Pavonia Avenue at Journal Square to St. Paul’s Avenue.
        </p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/jfk-safety-north-map.jpg"
          alt="Map of JFK Boulevard (CR 501) from Pavonia Ave near Journal Square PATH to St. Paul’s Ave in Jersey City"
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
