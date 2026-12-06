import type { ReactNode } from 'react'
import ActionNetworkLetter from '../components/ActionNetworkLetter'
import BeforeAfter, { type BeforeAfterPair } from '../components/BeforeAfter'
import CampaignAsks, { type Ask, AskImage } from '../components/CampaignAsks'
import CampaignCallout from '../components/CampaignCallout'
import CampaignHero from '../components/CampaignHero'
import ExpandRows, { type ExpandRow } from '../components/ExpandRows'
import FaqList, { type Faq } from '../components/FaqList'
import Figure from '../components/Figure'
import MoreTransitCampaigns from '../components/MoreTransitCampaigns'
import PhotoSlider, { type Slide } from '../components/PhotoSlider'
import { type Stat } from '../components/Stats'
import WinBanners from '../components/WinBanners'
import css from './better-light-rail.module.scss'

const petitionSlug = 'nj-transit-improve-the-light-rail-service-in-hudson-county'

const stats: Stat[] = [
  { value: '2,000+', label: 'rider signatures' },
  { value: '3', label: 'resolution of support' },
  { value: '11', label: 'letters of support' },
]

const asks: Ask[] = [
  {
    title: '10-MINUTE OFF-PEAK HEADWAYS',
    text: 'Trains every ten minutes, mid-day, nights, and weekends; because life happens outside peak commuter hours.',
    noun: 'picture',
    panel: (
      <AskImage
        src="/images/blr-9th-st-countdown-web.jpg"
        alt="Countdown sign at 9th Street station showing the next two West Side Ave trains at about 20 and 40 minutes"
        width={675}
      />
    ),
  },
  {
    title: 'BAYFRONT EXTENSION',
    text: 'Extend service to the Bayfront redevelopment in Jersey City, making it possible for this mixed',
    noun: 'map',
    bleed: true,
    panel: (
      <AskImage
        src="/images/blr-bayfront-extension-map.jpg"
        alt="Map of the proposed light rail extension from West Side Avenue to Bayfront/Route 440, with the existing West Side Ave, MLK Drive and Garfield Ave stations and their walking areas"
      />
    ),
  },
  {
    title: 'NORTHERN BRANCH EXTENSION',
    text: <>Carry the light rail north into Bergen County, finally putting the <b>B</b>{' '}in H<b>B</b>LR.</>,
    noun: 'map',
    panel: (
      <AskImage
        src="/images/blr-northern-branch-hover.jpg"
        alt="NJ TRANSIT project sheet: HBLR Northern Branch corridor map with seven proposed stations from 91st Street to Englewood Hospital"
        width={417}
      />
    ),
  },
]

const maintPhotos: Slide[] = [
  {
    src: '/images/blr-maint-1.jpg',
    alt: 'Shattered concrete panels beside light rail tracks at a crosswalk',
    caption: 'Broken concrete beside the tracks at a crosswalk',
  },
  {
    src: '/images/blr-maint-2.jpg',
    alt: 'Crumbling pavers and asphalt patches along curving light rail tracks through a crosswalk',
    caption: 'Crumbling pavers and patches along the rails',
  },
  {
    src: '/images/blr-maint-3.jpg',
    alt: 'Asphalt patching and broken pavers around light rail tracks in a street',
    caption: 'Patched and broken track bed in the street',
  },
]

/** A secondary ask's row: thumbnail, title, description. */
function SecondaryHead({ thumb, pos, title, children }: {
  thumb: string
  pos: string
  title: string
  children: ReactNode
}) {
  return (
    <span className={css.secHead}>
      <span className={css.thumb}><img src={thumb} alt="" style={{ objectPosition: pos }} loading="lazy" /></span>
      <span className={css.secText}>
        <span className={css.secTitle}>{title}</span>
        <span className={css.secDesc}>{children}</span>
      </span>
    </span>
  )
}

const secondaryAsks: ExpandRow[] = [
  {
    key: 'infill',
    label: 'View maps',
    head: (
      <SecondaryHead thumb="/images/blr-holland-park-map-web.jpg" pos="center 55%" title="INFILL STATIONS">
        New stops on the existing line at 15th Street in Hoboken and Holland Park in Jersey City, putting thousands more
        residents within a 10-minute walk of the light rail.
      </SecondaryHead>
    ),
    body: (
      <div className={css.infill}>
        <Figure
          src="/images/blr-holland-park-map-web.jpg"
          alt="The Missing Link: Holland Park station map with 5 and 10 minute walk radii"
          caption="Holland Park station, 5- and 10-minute walksheds"
        />
        <figure className={css.mapFigure}>
          <div className={css.mapFrame}>
            <iframe src="/maps/15th-st-station.html" title="15th Street station walkshed map" loading="lazy" />
          </div>
          <figcaption>15th Street station, Hoboken, 5- and 10-minute walksheds (same scale)</figcaption>
        </figure>
      </div>
    ),
  },
  {
    key: 'wye',
    label: 'View photo',
    head: (
      <SecondaryHead thumb="/images/blr-hoboken-wye.jpg" pos="center 25%" title="HOBOKEN WYE">
        Add a third track at the Hoboken Wye, the junction where the northern and southern lines meet. The system is
        already at capacity there, and more frequent service depends on it.
      </SecondaryHead>
    ),
    body: (
      <div className={css.w640}>
        <Figure
          src="/images/blr-hoboken-wye.jpg"
          alt="NJ TRANSIT project sheet: existing Hoboken Wye junction aerial and proposed bypass track diagram"
          caption="Existing junction and proposed bypass. Source: NJ TRANSIT project sheet"
        />
      </div>
    ),
  },
  {
    key: 'modernization',
    label: 'View photo',
    head: (
      <SecondaryHead thumb="/images/blr-broken-countdown-web.jpg" pos="center 30%" title="NETWORK MODERNIZATION">
        Countdown clocks that work, accurate real-time arrivals, and station infrastructure brought into a state of good
        repair, so riders can trust the system.
      </SecondaryHead>
    ),
    body: (
      <div className={`${css.w520} ${css.countdown}`}>
        <Figure
          src="/images/blr-broken-countdown-web.jpg"
          alt="A light rail platform countdown display showing a browser error page instead of train times"
          caption="A countdown display on the platform, showing an error instead of train times"
        />
      </div>
    ),
  },
  {
    key: 'accessibility',
    label: 'View photo',
    head: (
      <SecondaryHead thumb="/images/blr-elevator-out-of-service-web.jpg" pos="center 60%" title="ACCESSIBILITY">
        Elevators, ramps, and much more, they all have to be in good working order to ensure that <i>all</i>
        {'\u00a0'}riders can count on HBLR to be a system that works for them.
      </SecondaryHead>
    ),
    body: (
      <div className={css.w520}>
        <Figure
          src="/images/blr-elevator-out-of-service-web.jpg"
          alt="A light rail station elevator to the street, taped off with caution tape and an out-of-service sign"
          caption="A station elevator to the street, taped off and out of service"
        />
      </div>
    ),
  },
  {
    key: 'maintenance',
    label: 'View photos',
    head: (
      <SecondaryHead thumb="/images/blr-maint-2.jpg" pos="center 60%" title="MAINTENANCE">
        Cracked pavement, crumbling track beds, and gaps along the rails at street crossings are hazards for
        pedestrians, cyclists, and wheelchair users. Keep the right-of-way in good repair.
      </SecondaryHead>
    ),
    body: (
      <div className={css.w520}>
        <PhotoSlider photos={maintPhotos} frameClassName={css.maintFrame} />
      </div>
    ),
  },
]

const beforeAfterPairs: BeforeAfterPair[] = [
  {
    title: 'Station access ramp, reopened',
    before: '/images/blr-ramp-before.jpg',
    after: '/images/blr-ramp-after.jpg',
    beforeAlt: 'Before: a station access ramp blocked by metal barricades chained together',
    afterAlt: 'After: the same ramp open and clear, with a person walking up it',
  },
  {
    title: 'Danforth Avenue station stairs',
    before: '/images/blr-danforth-before.jpg',
    after: '/images/blr-danforth-after.jpg',
    beforeAlt: 'Before: worn, stained concrete stairs up to Danforth Avenue station',
    afterAlt: 'After: the Danforth Avenue station stairs with repaired steps and handrails',
  },
]

interface Supporter {
  /** People's names show as first name over SURNAME; organizations have only `name`. */
  first?: string
  name: string
  role: string
  /** Letter or resolution PDF, in `/docs/blr/`. */
  doc?: string
  /** Shown instead of a link when there's no PDF yet. */
  pending?: string
}

const letterSoon = 'Letter (PDF) coming soon'
const resolutionSoon = 'Resolution (PDF) coming soon'

const supporters: Supporter[] = [
  { first: 'Craig', name: 'GUY', role: 'County Executive,\nHudson County', pending: letterSoon },
  { first: 'Raj', name: 'MUKHERJI', role: 'Senator,\nDistrict 32', pending: letterSoon },
  { first: 'Ravi', name: 'BHALLA', role: 'Assemblyman, District 32', doc: 'los-bhalla.pdf' },
  { first: 'Katie', name: 'BRENNAN', role: 'Assemblywoman, District 32', doc: 'los-brennan.pdf' },
  { first: 'Shama', name: 'HAIDER', role: 'Assemblywoman, District 37', doc: 'los-haider.pdf' },
  { first: 'Jerry', name: 'WALKER', role: 'Assemblyman, District 31' },
  { first: 'Angela', name: 'MCKNIGHT', role: 'Senator,\nDistrict 31', doc: 'los-mcknight.pdf' },
  { first: 'James', name: 'SOLOMON', role: 'Mayor,\nJersey City', doc: 'los-solomon.pdf' },
  { first: 'Rob', name: 'MENENDEZ', role: 'Representative\nNJ-08', doc: 'los-menendez.pdf' },
  { first: 'Brian', name: 'STACK', role: 'Senator, District 33\nMayor, Union City', doc: 'los-stack.pdf' },
  { first: 'Emily', name: 'JABBOUR', role: 'Mayor,\nHoboken', doc: 'los-jabbour.pdf' },
  { first: 'Timothy', name: 'HENKEL', role: 'CEO,\nPennrose', doc: 'los-pennrose.pdf' },
  { name: 'HUDSON COUNTY COMMISSIONERS', role: 'Resolution of support', doc: 'ros-hccc.pdf' },
  { name: 'JERSEY CITY CITY COUNCIL', role: 'Resolution of support', pending: resolutionSoon },
  { name: 'HOBOKEN CITY COUNCIL', role: 'Resolution of support', pending: resolutionSoon },
]

function SupporterCard({ s }: { s: Supporter }) {
  const inner = (
    <>
      <div className={s.first ? css.person : css.org}>{s.first ? <>{s.first}<br />{s.name}</> : s.name}</div>
      <div className={css.role}>{s.role}</div>
      {s.doc
        ? <div className={css.docLink}>{s.doc.startsWith('ros-') ? 'Read the resolution (PDF) →' : 'Read the letter (PDF) →'}</div>
        : <div className={s.pending ? css.pending : css.note}>{s.pending ?? 'Letter of support'}</div>}
    </>
  )
  return s.doc
    ? <a href={`/docs/blr/${s.doc}`} target="_blank" rel="noreferrer" className={`${css.card} ${css.linkCard}`}>{inner}</a>
    : <div className={css.card}>{inner}</div>
}

const faqs: Faq[] = [
  {
    q: 'I don\'t use HBLR, so I shouldn\'t sign the petition, right?',
    a: (
      <p>
        Wrong. Even if you don't ride HBLR, you will benefit from HBLR being available to those who DO need better
        transit options. Less traffic, less pollution, and fewer parking challenges helps every single person in Hudson
        County and beyond.
      </p>
    ),
  },
  {
    q: 'I pay a lot in local taxes, won\'t this make my taxes go up?',
    a: (
      <>
        <p>No, because HBLR is funded through state taxes; 0% of what you pay locally funds it.</p>
        <p>
          We're not even asking for new funding, we're just asking the state to reallocate money wasted on turnpike and
          highway expansions that have been proven <i>not</i> to work, and instead spend your taxes on something that
          {' '}<i>is</i> proven to work.
        </p>
        <p>There's actually a good chance your local taxes will go down if our campaign asks are realized.</p>
      </>
    ),
  },
  {
    q: 'How would an expanded HBLR possibly lower my taxes?',
    a: (
      <p>
        Proximity to transit stations is incredibly valuable to both builders and residents, as everyone loves a short
        commute. As it stands, our transit networks are inadequate, making the parcels of land near transit very
        expensive, and ones far from transit unattractive. Expanding a transit network or including infill stations on
        the existing network increases the number of viable parcels for development, the housing supply, and the amount
        of tax revenue a municipality collects. This means the cost of taxes is distributed more equitably and doesn't
        fall on your household as heavily.
      </p>
    ),
  },
]

export default function BetterLightRail() {
  return (
    <div className="page">
      <CampaignHero
        name="Better Light Rail"
        logo="/images/blr-logo-trim.png"
        logoWidth={440}
        lede={
          'The Hudson-Bergen Light Rail is the 6th busiest light rail system in the country yet it hasn\'t been '
          + 'expanded since 2011. We need frequent, reliable service and connected communities now. You can help by '
          + 'signing the petition below.'
        }
        action={<a href="#petition" className="pill">Sign the petition</a>}
        stats={stats}
      />

      <WinBanners
        wins={[{
          date: 'Nov 2025',
          title: '$250M NJ TRANSIT CAPITAL COMMITMENT',
          text: 'NJ TRANSIT committed $250 million in capital funding to the Hudson-Bergen Light Rail.',
          href: 'https://www.nj.com/traffic/2026/09/heres-when-the-250m-hudson-bergen-light-rail-upgrade-work-will-begin.html',
        }]}
      />

      <CampaignAsks
        asks={asks}
        intro="Three changes that would make the Hudson-Bergen Light Rail a system people can rely on and reach."
      />

      <section className={`container ${css.secondary}`}>
        <div className={css.secIntro}>
          <h2 className="display display-64 green">HBLR RIDERS <i>ALSO</i> NEED</h2>
          <div className={`eyebrow ${css.inkLabel}`}>SECONDARY CAMPAIGN ASKS</div>
        </div>
        <ExpandRows rows={secondaryAsks} headClassName={css.secRow} bodyClassName={css.secBody} />
      </section>

      <section className={`container ${css.far}`}>
        <BeforeAfter
          pairs={beforeAfterPairs}
          footer={
            <div className={css.report}>
              <a href="https://tally.so/r/kdpNkM" target="_blank" rel="noreferrer" className="pill">Report An Issue</a>
              <p className={css.reportNote}>Please include a photo!</p>
            </div>
          }
        >
          <h2 className={`display display-64 green ${css.tight}`}>EVERY BIT MATTERS &amp; YOU CAN HELP</h2>
          <p className="prose">See issues like the ones we brought attention to? Tell us, we'll get the word to NJ Transit</p>
        </BeforeAfter>
      </section>

      <section className={`container ${css.far} ${css.supporters}`}>
        <div className={css.supportersHead}>
          <h2 className="display display-64 green">MEET OUR SUPPORTERS</h2>
          <p className={css.supportersText}>
            Elected officials, legislative branches, and business interests are all letting Governor Sherrill, Trenton,
            & NJ Transit they support our campaign.
          </p>
        </div>
        <div className={css.cards}>
          {supporters.map(s => <SupporterCard key={s.name} s={s} />)}
        </div>
      </section>

      <CampaignCallout
        id="petition"
        wide
        eyebrow="WANT BETTER CONNECTED COMMUNITIES?"
        title="ADD YOUR NAME TO 2,000+ WHO WANT BETTER LIGHT RAIL"
      >
        <ActionNetworkLetter slug={petitionSlug} />
      </CampaignCallout>

      <section className={`container ${css.far} ${css.faq}`}>
        <h2 className="display display-64 green">FAQ</h2>
        <FaqList items={faqs} />
      </section>

      <MoreTransitCampaigns current="/better-light-rail" />
    </div>
  )
}
