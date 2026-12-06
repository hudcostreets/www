import CampaignAsks, { type Ask, AskImage } from '../components/CampaignAsks'
import CampaignCallout from '../components/CampaignCallout'
import CampaignHero from '../components/CampaignHero'
import MoreTransitCampaigns from '../components/MoreTransitCampaigns'
import PhotoSlider, { type Slide } from '../components/PhotoSlider'
import { type Stat } from '../components/Stats'
import WinBanners, { type Win } from '../components/WinBanners'
import css from './a-better-path.module.scss'

const letterUrl = 'https://hudcostreets.org/panynj/action'

const stats: Stat[] = [
  { value: '8,000+', label: 'residents and NJ electeds mobilized' },
  { value: '20 min', label: 'reduction of wait between off-peak trains' },
  { value: '5 min', label: 'the off-peak frequency we\'re asking for' },
  { value: '3 mi', label: 'where PATH ends short of Newark Airport' },
]

const wins: Win[] = [
  {
    date: 'May 2026',
    title: 'EVERY LINE, EVERY DAY',
    text: 'All four PATH lines now run seven days a week, for the first time since 2001.',
    href: 'https://njbiz.com/path-restores-daily-service-all-lines-25-years/',
  },
  {
    date: 'Nov 2025',
    title: 'THE PORT AUTHORITY COMMITTED TO BETTER PATH SERVICE',
    href: 'https://hudcostreets.org/news/press-release-path-win',
    linkText: 'Read the press release',
  },
]

const riderPhotos: Slide[] = [
  {
    src: '/images/abp-bike-parking.jpg',
    alt: 'Bikes and e-bikes hanging on wall racks, with a scooter below, inside a glass-walled bike parking shelter beside an entrance marked To PATH Trains',
    caption: 'Secure Oonee pod at Grove St. PATH station.',
  },
  {
    src: '/images/abp-lift-mezzanine.jpg',
    alt: 'A rider with a suitcase, duffel bag and backpack waits at a platform lift signed Lift To Mezzanine Level',
    caption: 'A rider with luggage waits for the platform lift to the mezzanine.',
  },
  {
    src: '/images/abp-plaza-bike-racks.jpg',
    alt: 'Dozens of bikes, e-bikes and scooters locked to metal crowd-control barriers on a station plaza at sunset, with riders locking up',
    caption: 'Bikes and scooters locked to temporary barriers on a station plaza.',
  },
]

const asks: Ask[] = [
  {
    title: 'IMPROVED OFF-PEAK SERVICE',
    text: 'Continue the progress toward improved off-peak service. Keep pushing to secure the everyday service that makes car-free living a viable option.',
    noun: 'photo',
    panel: (
      <AskImage
        src="/images/abp-grove-countdown.jpg"
        alt="Arrival-time display on the Grove Street PATH platform showing JSQ in 1 minute, WTC in 2 minutes, 33rd in 6 minutes and NWK in 10 minutes, with riders waiting below"
        caption="Arrival times on the platform display at Grove Street."
        width={640}
      />
    ),
  },
  {
    title: 'IMPROVE THE RIDER EXPERIENCE',
    text: 'Maps, bike storage, ADA access, and IT that makes PATH an easy choice for all riders.',
    noun: 'photos',
    panel: <PhotoSlider photos={riderPhotos} frameClassName={css.riderFrame} fit="contain" center />,
  },
  {
    title: 'EXTEND PATH TO NEWARK AIRPORT',
    text: 'A one-seat ride to a global hub — a clear perk for every building and business it serves.',
    noun: 'map',
    panel: (
      <AskImage
        src="/images/abp-path-ewr-map-web.jpg"
        alt="Map: existing PATH service with a proposed extension from Newark Penn Station to a Newark Airport station"
        caption="PATH extension to Newark Airport station. Source: Regional Plan Association"
      />
    ),
  },
]

const podium = 'A speaker at the podium during public comment at a Port Authority of New York and New Jersey board meeting'
const publicMeeting = 'A speaker at the podium giving public comment at a public meeting, with attendees seated behind'
const speakerAlts = [...Array<string>(8).fill(podium), publicMeeting, publicMeeting]
const speakers: Slide[] = speakerAlts.map((alt, i) => ({
  src: `/images/abp-speaker-${String(i + 1).padStart(2, '0')}.jpg`,
  alt: `${alt} (photo ${i + 1} of ${speakerAlts.length})`,
}))

interface Supporter {
  name: string
  role: string
  href: string
}

/** Two columns, as in the design. */
const supporterColumns: Supporter[][] = [
  [
    { name: 'Rob Menendez', role: 'Congressman, NJ-08', href: 'https://x.com/repmenendez/status/1867266482872234181' },
    { name: 'Jerry Nadler', role: 'Congressman, NY', href: 'https://hudcostreets.org/s/Rep-Nadler-Final-Port-Authority-PATH-Letter-202506.pdf' },
    { name: 'LaMonica McIver', role: 'Congresswoman, NJ', href: 'https://hudcostreets.org/s/Rep-LaMonica-McIver-PATH-Letter-of-Support.pdf' },
    { name: 'Angela McKnight', role: 'NJ Senator', href: 'https://hudcostreets.org/s/Sen-Angela-McKnight-Letter-of-support-for-a-Better-Path-system.pdf' },
    { name: 'Raj Mukherji', role: 'NJ Senator', href: 'https://hudcostreets.org/s/PATH-LETTER-SEN-MUKHERJI.pdf' },
    { name: 'Barbara McCann Stamato', role: 'NJ Assemblywoman', href: 'https://x.com/bmccannstamato/status/1867277841588793616' },
    { name: 'Jessica Ramirez', role: 'NJ Assemblywoman', href: 'https://www.instagram.com/p/DGzRzSdTBa1/' },
    { name: 'John Allen', role: 'NJ Assemblyman', href: 'https://x.com/AsmJohnAllen/status/1867328453038813460' },
    { name: 'Craig Guy', role: 'County Executive', href: 'https://hudcostreets.org/s/CE-Letter-to-PANYNJ-Increasing-PATH-Service.pdf' },
  ],
  [
    { name: 'Hudson County Commissioners', role: 'Board of Commissioners', href: 'https://hudcostreets.org/s/Hudson-County-Board-of-Commisioners-PATH-Letter-of-Support.pdf' },
    { name: 'Steven Fulop', role: 'Mayor, Jersey City', href: 'https://x.com/stevenfulop/status/1867269939460997568' },
    { name: 'Ravi Bhalla', role: 'Mayor, Hoboken', href: 'https://x.com/RaviBhalla/status/1867326391542284474' },
    { name: 'Joyce Watterman', role: 'JC Council President', href: 'https://hudcostreets.org/s/CPJW-Support-Letter-For-PATH-Service.pdf' },
    { name: 'James Solomon', role: 'JC Councilman', href: 'https://hudcostreets.org/s/Councilman-James-Solomon-Letter-to-PATH-requesting-more-Service.pdf' },
    { name: 'Frank Gilmore', role: 'JC Councilman', href: 'https://hudcostreets.org/s/Councilman-Gilmore-051225-Letter-Requesting-PATH-Service-Improvements.pdf' },
    { name: 'Emily Jabbour', role: 'Hoboken Councilperson-at-Large', href: 'https://hudcostreets.org/s/Letter-to-PANYNJ-Asking-for-PATH-Service-Improvements-EJabbour.pdf' },
    { name: 'Hudson County Chamber of Commerce', role: 'Business community', href: 'https://hudcostreets.org/s/Hudson-Chamber-PATH-Service-Letter-250206.pdf' },
  ],
]

export default function ABetterPath() {
  return (
    <div className="page">
      <CampaignHero
        name="A Better PATH"
        logo="/images/abp-logo-trim.png"
        logoWidth={327}
        tagline="Frequent, reliable rapid transit connecting NY and NJ."
        lede={
          'It\'s about more than just the commute. This crucial system supports housing development and commercial '
          + 'interests in Essex and Hudson alike — the backbone that makes transit-oriented growth possible on both '
          + 'sides of the rivers.'
        }
        action={<a href={letterUrl} target="_blank" rel="noreferrer" className="pill">Write a letter</a>}
        stats={stats}
      >
        <div className={css.photo}>
          <img
            src="/images/abp-petition-presser.jpg"
            alt="A speaker at a podium with the City of Jersey City seal holds up a thick stack of petition pages at a press conference, with supporters and officials standing behind him"
          />
        </div>
      </CampaignHero>

      <WinBanners wins={wins} />

      <CampaignAsks asks={asks} />

      <div className={`container ${css.near}`}>
        <div className={css.photo}>
          <img
            src="/images/abp-i-ride-i-vote-group.jpg"
            alt="About forty A Better PATH supporters gathered in a brick-walled patio, smiling and holding signs that read I ride, I vote"
            loading="lazy"
          />
        </div>
      </div>

      <section className={`container ${css.far} ${css.speakers}`}>
        <div className={css.speakersText}>
          <h2 className={`display display-64 green ${css.tight}`}>WE SHOW UP AND INSPIRE OTHERS TO AS WELL</h2>
          <p className="prose">Just a few of the speakers we organized to get improved service.</p>
        </div>
        <PhotoSlider photos={speakers} frameClassName={css.speakerFrame} fit="contain" center />
      </section>

      <section className={`container ${css.far} ${css.supporters}`}>
        <div className={css.supportersHead}>
          <h2 className="display display-64 green">WHO SUPPORTED OUR CAMPAIGN WIN?</h2>
          <p className={css.supportersText}>
            Elected officials in New Jersey and New York, and the Hudson County Chamber of Commerce, are on record for
            better PATH service.
          </p>
        </div>
        <div className={css.list}>
          {supporterColumns.map((column, i) => (
            <div key={i} className={css.column}>
              {column.map(s => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className={css.row}>
                  <span className={css.name}>{s.name}</span>
                  <span className={css.role}>{s.role} <span className="green">↗</span></span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </section>

      <CampaignCallout
        eyebrow="Ride the PATH?"
        title="HELP US REACH 10,000 SIGNATURES"
        text="Take 2 minutes to send a letter to decision makers asking for more PATH trains on weekends and off-peak, and extending the network to Newark Airport. Or join us canvassing at PATH stations on Saturdays."
        actions={
          <>
            <a href={letterUrl} target="_blank" rel="noreferrer" className="pill light">Write a letter</a>
            <a href="https://hudcostreets.org/panynj/volunteer" target="_blank" rel="noreferrer" className="pill outline">
              Canvass with us
            </a>
          </>
        }
      />

      <MoreTransitCampaigns current="/a-better-path" />
    </div>
  )
}
