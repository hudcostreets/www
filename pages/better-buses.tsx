import { type ReactNode, useState } from 'react'
import CampaignAsks, { type Ask, AskImage } from '../components/CampaignAsks'
import CampaignCallout from '../components/CampaignCallout'
import CampaignHero from '../components/CampaignHero'
import ExpandRows, { type ExpandRow } from '../components/ExpandRows'
import Figure from '../components/Figure'
import MoreTransitCampaigns from '../components/MoreTransitCampaigns'
import { SlideControls } from '../components/PhotoSlider'
import { type Stat } from '../components/Stats'
import WinBanners from '../components/WinBanners'
import css from './better-buses.module.scss'

const surveyUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdkdjodzHcpToTyt1ZiOY9lhgMvhwxSPSOFg0iFpy67ej9log/viewform?usp=publish-editor'

const stats: Stat[] = [
  { value: '30M+', label: 'bus rides a year in Hudson County' },
  { value: '8 mph', label: 'Hudson\'s near-worst-in-nation average bus speed' },
  { value: '15 mph', label: 'the average speed we\'re pushing for' },
]

const asks: Ask[] = [
  {
    title: 'FIX JFK BLVD',
    text: 'Bus Rapid Transit that delivers fast, dedicated-lane service along Hudson County\'s busiest corridor.',
    noun: 'map',
    panel: (
      <AskImage
        src="/images/bb-jfk-brt-study.jpg"
        alt="JFK Boulevard BRT study area map showing composite population and employment density along JFK Blvd from Bayonne to North Bergen"
        width={813}
      />
    ),
  },
  {
    title: 'FIX THE APP',
    text: 'Know when the bus is coming for reduced stress and increased peace of mind. Make the app rider-friendly & replace outdated transponders on buses so the IT is current and accurate.',
    noun: 'screenshot',
    panel: (
      <AskImage
        src="/images/bb-app-error.png"
        alt="NJ TRANSIT app screenshot: searching for a bus stop on Newark Avenue returns an error, Stop not found"
        width={404}
      />
    ),
  },
  {
    title: 'SPEED UP THE BUSES',
    text: 'Increase average speed to 15 mph from Hudson\'s near-worst-in-nation 8 mph average; traffic-signal priority, queue jumps, and route optimization',
    noun: 'picture',
    bleed: true,
    panel: (
      <AskImage
        src="/images/bb-bus-traffic-jfk.jpg"
        alt="NJ TRANSIT 125 bus stuck in traffic on JFK Boulevard at Beach Street"
      />
    ),
  },
]

/** A "bus riders also need" row: title in the left column, text (and the open/close prompt, if any) in the right. */
function need(title: string, text: string) {
  return (prompt: ReactNode) => (
    <span className={css.need}>
      <span className={css.needTitle}>{title}</span>
      <span className={css.needText}>
        <span className={css.needDesc}>{text}</span>
        {prompt}
      </span>
    </span>
  )
}

const needs: ExpandRow[] = [
  {
    key: 'corridors',
    head: need('PRIORITY BUS CORRIDORS', 'Keep major bus routes clear of illegal parking and other obstacles so buses can move reliably.'),
  },
  {
    key: 'stops',
    head: need('ACCESSIBLE BUS STOPS', 'Build bus bulbs and level boarding stops so seniors, people with disabilities, and all riders can board safely and quickly.'),
  },
  {
    key: 'intersections',
    head: need('BETTER INTERSECTIONS', 'Redesign intersections to help buses turn easily and reduce delays, including setting back stop lines and improving street geometry.'),
  },
  {
    key: 'parking',
    label: 'View photo',
    head: need('PARKING ENFORCEMENT', 'Stop drivers from using illegal areas as their private parking, this slows down buses and creates avoidable danger to pedestrians and cyclists.'),
    body: (
      <Figure
        src="/images/bb-parking-bus-stop.jpg"
        alt="An SUV parked in a bus stop forces an NJ TRANSIT bus to stop in the travel lane, away from the curb"
        caption="A car parked in the bus stop keeps the bus from reaching the curb"
      />
    ),
  },
]

const riderScenes = [
  {
    title: 'WHEN BUS RIDERS’ NEEDS ARE MET',
    caption: 'Riders can safely board, traffic can pass, and everyone gets where they\'re going.',
    src: '/images/bb-needs-met-bus-stop.jpg',
    alt: 'A group of riders with backpacks boards an NJ Transit route 80 bus pulled up to the curb at a bus stop with benches and a street tree',
    pos: '50% 40%',
  },
  {
    title: 'AND WHEN THEY AREN’T',
    caption: 'Illegally parked car results in bus unable to make a turn at a tight intersection, backing up traffic as a result.',
    src: '/images/bb-needs-unmet-blocked-turn.jpg',
    alt: 'An NJ Transit bus turning across a narrow intersection lined with parked cars, with a line of cars waiting behind it',
    pos: '45% 50%',
  },
]

/** Two photos, met vs. unmet needs, whose heading and caption change with the photo. */
function RiderScenes() {
  const [index, setIndex] = useState(0)
  const n = riderScenes.length
  const scene = riderScenes[index]
  return (
    <section className={`container ${css.scenes}`}>
      <div className={css.sceneText}>
        <h3 className={`display ${css.sceneTitle}`}>{scene.title}</h3>
        <p className="prose">{scene.caption}</p>
        <SlideControls
          index={index}
          count={n}
          onPrev={() => setIndex(i => (i - 1 + n) % n)}
          onNext={() => setIndex(i => (i + 1) % n)}
        />
      </div>
      <div className={css.scenePhoto}>
        <img src={scene.src} alt={scene.alt} style={{ objectPosition: scene.pos }} loading="lazy" />
      </div>
    </section>
  )
}

export default function BetterBuses() {
  return (
    <div className="page">
      <CampaignHero
        name="Better Buses"
        logo="/images/better-buses-logo-trim.png"
        logoWidth={338}
        tagline="Serving communities that rail cannot."
        lede={
          'It\'s time to fill the gaps in Hudson County\'s transit network with efficient, reliable bus service. At '
          + 'pennies on the dollar compared to rail infrastructure, Hudson can\'t afford not to make these improvements.'
        }
        action={<a href={surveyUrl} target="_blank" rel="noreferrer" className="pill">Take our quick survey</a>}
        stats={stats}
      />

      <WinBanners
        wins={[{
          date: 'Apr 2026',
          title: 'JFK BOULEVARD BRT STUDY FUNDED',
          text: 'Hudson County commissioners voted 9-0 to award a $150,000 contract for a Bus Rapid Transit feasibility study on Kennedy Boulevard in Bayonne and Jersey City.',
          href: 'https://hudsoncountyview.com/hudson-county-awards-150k-contract-for-kennedy-boulevard-brt-feasibility-study/',
        }]}
      />

      <CampaignAsks asks={asks} />

      <section className="container section">
        <h2 className="display display-64 green">WHAT IS BRT (BUS RAPID TRANSIT)?</h2>
        <div className={css.brt}>
          <img
            src="/images/bb-what-is-brt.jpg"
            alt="Illustration of a bus rapid transit station with six labelled features: off-board fare collection, so passengers board quickly without lining up to pay; branding that makes rapid transit visible; intersection treatments such as transit signal priority and limited left turns; enhanced stations with platform-level boarding, ticket vending, real-time information and large shelters; dedicated bus lanes that keep buses out of congestion; and high-capacity vehicles with more doors and lower floors"
            loading="lazy"
          />
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-64 green">BUS RIDERS ALSO NEED</h2>
        <ExpandRows rows={needs} headClassName={css.needRow} bodyClassName={css.needBody} />
      </section>

      <RiderScenes />

      <CampaignCallout
        eyebrow="Ride the bus?"
        title="TELL US WHAT NEEDS FIXING"
        text="Take our quick survey about the issues you encounter on NJ Transit buses and what you would like to see improved."
        actions={<a href={surveyUrl} target="_blank" rel="noreferrer" className="pill light">Take the survey</a>}
      />

      <MoreTransitCampaigns current="/better-buses" />
    </div>
  )
}
