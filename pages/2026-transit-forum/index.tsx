import { Link } from 'react-router'
import EmbedFrame from '../../components/EmbedFrame'
import Figure from '../../components/Figure'
import LogoCards, { type LogoCardItem } from '../../components/LogoCards'
import PageHeader from '../../components/PageHeader'
import PeopleGrid, { type Person } from '../../components/PeopleGrid'
import PhotoSlider, { type Slide } from '../../components/PhotoSlider'
import { Row, RowList } from '../../components/RowList'
import css from './index.module.scss'

const IMG = '/images/2026-transit-forum'
const PLAYLIST = 'PLStOCVucxtq4wDOUd3Y2YknvJyijTwNvd'
const RECAP = 'https://newsletter.hudcostreets.org/archive/Transit-Forum-Recap/'

const photo = (slug: string) => `${IMG}/people/${slug}.jpg`

const gallery: Slide[] = [
  { src: '0862f800-b056-4011-9c89-eb2c87100fd9-1-105-c.jpg', alt: 'A speaker at the podium before a full Sky Room audience' },
  { src: 'dc495ee4-5e83-4524-bf49-a679d0407346-1-105-c.jpg', alt: 'The audience during a panel' },
  { src: '41463665-57ca-49fe-924c-607125d074bd-1-105-c.jpg', alt: 'A panel seated at the front of the room' },
  { src: 'img-3129.jpg', alt: 'Panelists at a long table in front of the Sky Room windows' },
  { src: 'img-7710.jpg', alt: 'A panel with the Jersey City skyline behind it' },
  { src: 'img-7713.jpg', alt: 'A panel seen from the back of the room' },
  { src: 'img-7717.jpg', alt: 'A speaker at the lectern by the windows' },
  { src: 'pxl-20260425-151041421.jpg', alt: 'Attendees at lunch tables' },
  { src: '6299d719-51cc-4f54-a1fc-f41b76b5fae2-1-105-c.jpg', alt: 'Attendees looking at displays around the room' },
  { src: 'pxl-20260425-161752840.jpg', alt: 'Attendees talking by a display table' },
  { src: 'pxl-20260425-185453508.jpg', alt: 'A crowd around the display tables' },
  { src: 'f63dd4e0-43bc-46f0-8ce1-3e03c399142d-1-105-c.jpg', alt: 'A display on the history of Jersey City’s railroad infrastructure' },
  { src: 'img-1210.jpg', alt: 'Three people on a cargo bike in the Sky Room' },
  { src: 'pxl-20260425-192509047.jpg', alt: 'An infrastructure tour crossing a street in the rain' },
  { src: 'pxl-20260425-202752219.jpg', alt: 'Forum organizers and guests in a selfie on a light rail train' },
].map(s => ({ ...s, src: `${IMG}/gallery/${s.src}` }))

const schedule: [string, string][] = [
  ['7:15am', 'Doors open, Registration & Breakfast'],
  ['8:00am', 'Welcome & Opening Remarks'],
  ['8:30am', 'Panel #1 - Better Buses: Exploring BRT for Hudson County and Beyond'],
  ['9:20am', 'Panel #2 - Better PATH: From Service Improvements to EWR Extension Plan'],
  ['10:10am', 'Panel #3 - Better Light Rail: Connecting Hudson, Bergen & Essex Counties'],
  ['11:00am', 'Panel #4 - Funding Transit in NJ: From Operations to Capital Projects'],
  ['12:00pm', 'Keynote by Priya Jain, Chair of NJ TRANSIT and Commissioner of the New Jersey Department of Transportation'],
  ['12:30pm', 'Lunch'],
  ['1:30pm', '“Bus Bench Chat”: Access to Transit or “First and Last Mile Solutions”'],
  ['2:30pm', 'Infrastructure Tours Depart'],
  ['2:45pm', '“Data-Driven Advocacy,” a presentation by Ryan Williams'],
  ['3:30pm', '“The #1 Bus Chronicles” Film Screening + Q&A with filmmaker Joel Katz'],
  ['5:00pm', 'Closing Remarks'],
  ['5:30pm', 'Happy Hour'],
]

const campaigns = [
  { path: '/better-buses', logo: 'better-buses-hccs-tagline-screen.png', alt: 'Better Buses' },
  { path: '/a-better-path', logo: 'abp-final-logo-hccs-tagline-high.png', alt: 'A Better PATH' },
  { path: '/better-light-rail', logo: 'better-light-rail-logo-hccs-tagline-high-cropped.png', alt: 'Better Light Rail' },
]

const headliners: Person[] = [
  { name: 'Priya Jain', role: 'Keynote · Chair of NJ TRANSIT, Commissioner of the New Jersey Department of Transportation', photo: photo('priya-jain') },
  { name: 'Katie Brennan', role: 'MC · Assemblywoman, District 32', photo: photo('katie-brennan') },
  { name: 'James Solomon', role: 'Welcome · Mayor, Jersey City', photo: photo('james-solomon') },
  { name: 'Craig Guy', role: 'Opening Remarks · County Executive, Hudson County', photo: photo('craig-guy') },
]

const kaplan: Person = { name: 'Andy Kaplan', role: 'Jersey City Director of Infrastructure, ITE-Met board, HudCoStreets Advisory Council', photo: photo('andy-kaplan') }
const katz: Person = { name: 'Leah Katz', role: 'Acting Senior Director, Capital Planning, NJ Transit', photo: photo('leah-katz') }
const moderator = (p: Person): Person => ({ ...p, role: `Moderator · ${p.role}` })

const panels: { time: string, title: string, people: Person[] }[] = [
  { time: '8:30 am', title: 'Better Buses: Exploring BRT for Hudson County and Beyond', people: [
    { name: 'Francesca Giarratana', role: 'Deputy Director, Dept. of Planning', photo: photo('francesca-giarratana') },
    katz,
    { name: 'Walter Hook, Ph.D.', role: 'BRT Planning International', photo: photo('walter-hook') },
    { name: 'Renae Reynolds', role: 'Executive Director, Tri-State Transportation Campaign', photo: photo('renae-reynolds') },
    { name: 'Phil Betheil', role: 'Deputy Director of Bus Priority, NYCDOT', photo: photo('phil-betheil') },
    moderator({ name: 'Clayton Lane', role: 'Trustee, HudCoStreets', photo: photo('clayton-lane') }),
    moderator({ name: 'James Lee', role: 'Trustee, HudCoStreets', photo: photo('james-lee') }),
  ] },
  { time: '9:20 am', title: 'Better PATH: From Service Improvements to EWR Extension Plan', people: [
    { name: 'Raishea Haines', role: 'Superintendent of Transportation at PATH', photo: photo('raishea-haines') },
    { name: 'Jim Heitmann', role: 'Chief Operating Officer, PANYNJ', photo: photo('jim-heitmann') },
    { name: 'Morgan Keane', role: 'Program Director, CX Strategy & Execution, PANYNJ', photo: photo('morgan-keane') },
    { name: 'Rebecca Riehl', role: 'Assistant Director, Passenger Services & Customer Experience Division', photo: photo('rebecca-riehl') },
    moderator(kaplan),
  ] },
  { time: '10:10 am', title: 'Better Light Rail: Connecting Hudson, Bergen & Essex Counties', people: [
    { name: 'Denise Ridley', role: 'Council President, Jersey City', photo: photo('denise-ridley') },
    katz,
    { name: 'Bill O’Dea', role: 'Hudson County Commissioner, District 2', photo: photo('bill-odea') },
    { name: 'Emily Manz', role: 'Chief Business Development Officer, Director of Marketing, Invest Newark', photo: photo('emily-manz') },
    { name: 'Timothy Henkel', role: 'Chief Executive Officer, Pennrose, LLC', photo: photo('timothy-henkel') },
    { name: 'Shama A. Haider', role: 'Assemblywoman, District 37', photo: photo('shama-haider') },
    moderator({ name: 'Emory Edwards', role: 'Executive Dir. Hudson County Chamber of Commerce', photo: photo('emory-edwards') }),
  ] },
  { time: '11:00 am', title: 'Funding Transit in New Jersey: From Operations to Capital Projects', people: [
    { name: 'Senator Angela McKnight', role: 'District 31', photo: photo('angela-mcknight') },
    { name: 'Senator Raj Mukherji', role: 'District 32', photo: photo('raj-mukherji') },
    { name: 'Assemblywoman Katie Brennan', role: 'District 32', photo: photo('katie-brennan') },
    { name: 'Rep. LaMonica McIver', role: 'NJ-10', photo: photo('lamonica-mciver') },
    { name: 'Rep. Rob Menendez', role: 'NJ-08', photo: photo('rob-menendez') },
    { name: 'Assemblyman Andrew Macurdy', role: 'District 21', photo: photo('andrew-macurdy') },
    { name: 'Assemblywoman Shama A. Haider', role: 'District 37', photo: photo('shama-haider') },
    moderator({ name: 'Zoe Baldwin', role: 'VP, State Programs, Regional Plan Association', photo: photo('zoe-baldwin') }),
    moderator({ name: 'Doug O’Malley', role: 'State Director, Environment NJ', photo: photo('doug-omalley') }),
  ] },
  { time: '1:30 pm', title: '“Bus Bench Chat”: Access to Transit, First & Last Mile Solutions', people: [
    { name: 'Shabazz Stuart', role: 'Founder and CEO of Oonee', photo: photo('shabazz-stuart') },
    { name: 'Debra Kagan', role: 'Executive Director, NJ Bike & Walk Coalition', photo: photo('debra-kagan') },
    { name: 'Reba Oduro', role: 'Senior Transportation Planner, Horizon 54', photo: photo('reba-oduro') },
    kaplan,
    moderator({ name: 'Talya Schwartz', role: 'President of SafeStreets JC, Vice President of HudCoStreets', photo: photo('talya-schwartz') }),
  ] },
]

const committee: Person[] = [
  { name: 'Emmanuelle Morgen', role: 'HudCoStreets Executive Director', photo: photo('emmanuelle-morgen') },
  { name: 'Andy Kaplan', role: 'Director of Infrastructure, Jersey City, HudCoStreets Advisory Council', photo: photo('andy-kaplan-committee') },
  { name: 'Beatriz Bofill', role: 'HudCoStreets trustee, Bike JC trustee', photo: photo('beatriz-bofill') },
  { name: 'Paul Dennison', role: 'Management Consultant, Dennison Associates', photo: photo('paul-dennison') },
  { name: 'Jack McKee', role: 'HudCoStreets PATH Campaign Organizer', photo: photo('jack-mckee') },
  { name: 'Elaine Du', role: 'ITE-Met board', photo: photo('elaine-du') },
]

const sponsor = (tier: string) => ([name, file]: [string, string]): LogoCardItem => ({ name, logo: `${IMG}/sponsors/${tier}/${file}`, alt: name })

const sponsors: { tier: string, items: LogoCardItem[] }[] = [
  { tier: 'Vision Zero Heroes', items: ([
    ['Newport', 'newport-40-years-horizontal-full-color-logo.png'],
    ['Port Authority of New York and New Jersey', 'pa-logo-alrs-blue-rgb.png'],
    ['MPS Intelligent Infrastructure', 'mps-logo-jpeg-main.jpg'],
    ['Fidelity Investments', 'fid-core-logo-green.jpg'],
  ] as [string, string][]).map(sponsor('vision-zero-heroes')) },
  { tier: 'Civic Stewards', items: ([
    ['Saint Peter’s University', 'spu-logo-rgb-fullcolor-web-alt.jpg'],
    ['Vaccaro Law', 'vaccaro-law-logo.jpg'],
    ['Hudson County Vision Zero', 'visionzerologo4kfinalv16-6-2023.jpg'],
    ['Streets PAC NJ', 'round-logo.png'],
  ] as [string, string][]).map(sponsor('civic-stewards')) },
  { tier: 'Community Partners', items: ([
    ['ITE Metropolitan Section of NY & NJ', 'ite-metsection-color-logo.jpg'],
    ['Sustainable JC', 'sjc-logo-with-url.jpg'],
    ['BFJ Planning', 'bfj-planning-logo.jpg'],
    ['Mercer Planning Associates', 'mpa-cmyk-large.jpg'],
    ['Silverman', 'silverman-logo-color-1.jpg'],
    ['The Petrova Experience', 'tpe-logo-horizwithtagline-blk-hr-4.jpg'],
    ['New Jersey Bike & Walk Coalition', 'njb-w-coalition-stacked-yellow-knockout.jpg'],
    ['Bike JC', 'bike-jc-solid-logo.jpg'],
    ['Tri-State Transportation Campaign', 'tstc-logo.jpg'],
    ['Empower NJ', 'empower-logo.png'],
    ['French & Parrello Associates', 'fpa-name-color-blue.jpg'],
    ['Arup', 'arup-logo-red-rgb-centred.jpg'],
  ] as [string, string][]).map(sponsor('community-partners')) },
]

export default function TransitForum2026() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Impact & Events', path: '/impact' }]} title="2026 North Jersey Transit Forum">
        <p className="lede">
          What if North Jersey had a transit system that truly served everyone? The 2026 North Jersey Transit Forum
          creates a space for residents, agencies, businesses, and community leaders to answer that question together.
          Organized by HudCoStreets, the forum transforms diverse perspectives into a powerful, unified vision for the
          future of regional mobility.
        </p>
        <div className={css.actions}>
          <a href={`https://www.youtube.com/playlist?list=${PLAYLIST}`} target="_blank" rel="noreferrer" className="pill">Watch the recordings</a>
          <a href={RECAP} target="_blank" rel="noreferrer" className="pill outline">Read the recap</a>
        </div>
      </PageHeader>

      <section className="container section">
        <Figure src={`${IMG}/hero/forum-banner.jpg`} alt="Let’s Connect: North Jersey Transit Forum, April 25, 2026, Saint Peter’s University, Jersey City" large />
      </section>

      <section className="container section">
        <h2 className="display display-56 green">A day of possibilities</h2>
        <div className="prose">
          <p>
            If you weren’t one of the over 200 attendees we welcomed at our North Jersey Transit Forum on April 25th, we
            made sure to record all the highlights. We had an incredible turn-out of community members and speakers all
            focused on discussing one thing: real progress towards investing in public transit and away from
            auto-centricity.
          </p>
          <p>
            Our newsletter showcases the highlights of the day including quotes from our speakers, photos of the displays
            and more! <a href={RECAP} target="_blank" rel="noreferrer">Read the recap ↗</a>
          </p>
          <p>
            An incredible number of speakers gathered to speak at five moderated panels, each focusing on a different
            aspect of public transit now and potentially in the future. Catch our recordings to see our guest speakers in
            action:
          </p>
        </div>
        <EmbedFrame src={`https://www.youtube-nocookie.com/embed/videoseries?list=${PLAYLIST}`} title="North Jersey Transit Forum recordings (YouTube playlist)" ratio="16 / 9" />
        <div className="prose">
          <p>Thank you for making the North Jersey Transit Forum such a success.</p>
          <p>– Everyone at Hudson County Complete Streets</p>
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Photo gallery</h2>
        <PhotoSlider photos={gallery} />
        <div className={css.map}>
          <Figure src={`${IMG}/gallery/transit-future-map.jpg`} alt="Map of a future North Jersey transit network" caption="North Jersey Transit Future, designed by Kara Fischer" />
        </div>
      </section>

      <section id="schedule" className={`container section ${css.anchor}`}>
        <h2 className="display display-56 green">Schedule: April 25, 2026</h2>
        <p className="prose">The Duncan Family Sky Room, Saint Peter’s University</p>
        <RowList ruled>
          {schedule.map(([time, what]) => (
            <Row key={time} head={<div className={css.time}>{time}</div>}>{what}</Row>
          ))}
        </RowList>
        <div className={css.campaigns}>
          {campaigns.map(c => (
            <Link key={c.path} to={c.path}><img src={`${IMG}/campaigns/${c.logo}`} alt={c.alt} loading="lazy" /></Link>
          ))}
        </div>
      </section>

      <section id="program" className={`container section ${css.anchor}`}>
        <h2 className="display display-56 green">Programming &amp; speakers</h2>
        <PeopleGrid people={headliners} />
        {panels.map(panel => (
          <div key={panel.time} className={css.panel}>
            <div className={css.time}>{panel.time}</div>
            <h3 className="display display-36">{panel.title}</h3>
            <PeopleGrid people={panel.people} small />
          </div>
        ))}
      </section>

      <section id="planners" className={`container section ${css.anchor}`}>
        <h2 className="display display-56 green">Planning committee</h2>
        <PeopleGrid people={committee} small />
      </section>

      <section id="sponsor" className={`container section ${css.anchor}`}>
        <h2 className="display display-56 green">Sponsors</h2>
        {sponsors.map(s => (
          <div key={s.tier} className={css.tier}>
            <h3 className="display display-32">{s.tier}</h3>
            <LogoCards items={s.items} columns={4} small />
          </div>
        ))}
        <p className="prose">
          See the <a href="/docs/events/2026-transit-forum-sponsorship-deck.pdf" target="_blank" rel="noreferrer">sponsorship
          opportunities (PDF)</a> we offered for this forum, or <Link to="/sponsorship">sponsor HCCS</Link>.
        </p>
      </section>
    </div>
  )
}
