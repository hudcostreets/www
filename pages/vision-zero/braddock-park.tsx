import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Grade, Step, Steps } from '../../components/Steps'
import { visionZeroCrumbs } from './crumbs'

export default function BraddockPark() {
  return (
    <div className="page">
      <PageHeader crumbs={visionZeroCrumbs} title="Blvd East: Braddock Park">
        <p className="lede">JFK Boulevard East through James J. Braddock North Hudson Park in North Bergen.</p>
      </PageHeader>

      <section className="container section">
        <Figure
          large
          src="/images/blvde-braddock-map.jpg"
          alt="Location map of JFK Blvd East through Braddock Park, North Bergen, with the project area outlined in red"
        />
      </section>

      <section className="container section">
        <Steps>
          <Step title="Background">
            <p className="prose">Braddock park two dangerous intersections that have been the sites of numerous crashes.</p>
          </Step>
          <Step title="What’s proposed">
            <Figure
              src="/images/blvde-braddock-proposed.jpg"
              alt="JFK Blvd. East Safety Improvements Project sheet, from Main Drive to Palisades Triangle Plaza at James J. Braddock Park: two modern roundabouts, a median and outside shoulders, a mid-block crosswalk with flashing beacons and a pedestrian refuge island, and replaced sidewalks and curb ramps, shown on an aerial plan labeled Recommended Alternative"
            />
            <p className="prose">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua.
            </p>
          </Step>
          <Step title="Our grade">
            <Grade letter="B">
              <p className="prose">Someone jump in</p>
            </Grade>
          </Step>
          <Step title="What we want instead">
            <p className="prose">
              We would like to see protected bike lanes included in this County park as was done in Lincoln Park
            </p>
          </Step>
        </Steps>
      </section>
    </div>
  )
}
