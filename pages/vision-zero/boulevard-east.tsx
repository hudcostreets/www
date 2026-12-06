import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function BoulevardEast() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Boulevard East">
        <p className="lede">
          There is federal funding and a design earmarked for a protected cycle track on Boulevard East. A multi-use
          cycle track would provide safety for all types of active modes of transportation to thousands of people along
          this corridor of overburdened communities. However, local officials have not committed to the bike lane.
        </p>
      </PageHeader>

      <section className="container section">
        <div className="intro">
          <div className="eyebrow">Project route</div>
          <h2 className="display display-40">From Hoboken to North Bergen</h2>
          <p className="prose">
            The corridor runs along JFK Boulevard East and Park Avenue through Hoboken, Weehawken, West New York,
            Guttenberg and North Bergen.
          </p>
        </div>
        <Figure
          large
          src="/images/blvde-project-limits-map.jpg"
          alt="Project limits, 4.4 miles: Boulevard East from 14th Street, Hoboken to Wall Street, North Bergen, through Hoboken, Weehawken, West New York, Guttenberg and North Bergen"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">
              Blvd East is the crown jewel of the Hudson County road network. It connects five municipalities, provides
              access to many parks, and serves as a transit corridor for both local and intrastate travel.
            </p>
          </Step>
          <Step title="What’s proposed">
            <p className="prose">
              Right now there are two design options, one including parallel parking, the other including angled
              parking.
            </p>
            <p className="prose">
              Of those two options, we prefer the parallel option, as it creates design consistency from one
              municipality to the next, while allowing the county to make future changes that would allow Blvd East to
              become a true Complete Street.
            </p>
            <Figure
              src="/images/blvde-braddock-options.jpg"
              alt="Two proposed cross-sections for JFK Blvd East, 50-foot roadway. Option 1: 8-foot parking lane, two 11-foot drive lanes, 5-foot parking buffer, 14-foot angled parking. Option 2: two 12-foot parking lanes and two 13-foot drive lanes. Neither includes a bike lane."
            />
          </Step>
          <Step title="Our grade">
            <Grade letter="C">
              <p className="prose">This project improves road and pedestrian safety, but provides little for bikes beyond a</p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <Figure
              src="/images/blvde-design.jpg"
              alt="Rendering of Boulevard East with a green two-way protected cycle track along the cliffside, raised crosswalks, and a bus in the travel lane"
            />
            <p className="prose">
              There was a real opportunity in 2021 to make Boulevard East a complete street with a protected cycle track
              that would entirely separate cyclists, pedestrians, and vehicles.
            </p>
            <p className="prose">While this is not currently on the table, it should be what guides any efforts.</p>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
