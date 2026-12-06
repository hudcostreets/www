import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function BikeNetwork() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Hudson County Bike Network">
        <p className="lede">A connected network of bike routes linking every Hudson County municipality.</p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/hc-bike-network-map.jpg"
          alt="Map of the proposed Hudson County bike network, with green routes across Secaucus, North Bergen, Union City, Weehawken, Hoboken and Jersey City"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              The lack of a proposed County-wide bike network makes it more challenging to build protected bicycle
              infrastructure than it needs to be.
            </p>
          </Step>
          <Step title="What (we) propose">
            <p className="prose">
              We call on the County to study their roadways, identify where they have existing bike infrastructure, and
              identify how they hope to update roads without any existing or planned bike infrastructure.
            </p>
            <p className="prose">The completed study should include a color-coded map similar to the one you see above.</p>
          </Step>
          <Step title="Our grade">
            <Grade letter="A">
              <p className="prose">
                While just a conceptual product, we would be thrilled to see the County take this step towards supporting
                micromobility.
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
