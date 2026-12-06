import { Link } from 'react-router'
import Accordion, { type AccordionItem } from '../components/Accordion'
import PhotoCarousel, { type Photo } from '../components/PhotoCarousel'
import SignupBox from '../components/SignupBox'
import css from './home.module.scss'

const campaignCards = [
  { logo: '/images/abp-logo-trim.png', name: 'A Better PATH', path: '/a-better-path' },
  { logo: '/images/blr-logo-trim.png', name: 'Better Light Rail', path: '/better-light-rail' },
  { logo: '/images/better-buses-logo-trim.png', name: 'Better Buses', path: '/better-buses' },
]

const impact = [
  {
    label: '2026 · Highways',
    title: 'Turnpike expansion stopped',
    text: 'Governor Sherrill chose the "One Bridge Solution" over a $10.7 billion highway expansion.',
    href: 'https://turnpiketrap.org',
  },
  {
    label: '2026 · Light Rail',
    title: '$250M for the light rail',
    text: 'A capital commitment from NJ TRANSIT for the Hudson-Bergen Light Rail.',
    href: 'https://www.nj.com/traffic/2026/09/heres-when-the-250m-hudson-bergen-light-rail-upgrade-work-will-begin.html',
  },
  {
    label: '2025 · PATH',
    title: 'PATH service restored',
    text: 'Weekend service back to its highest level in 25 years.',
    href: 'https://njbiz.com/path-restores-daily-service-all-lines-25-years/',
  },
  {
    label: '2026 · Recognition',
    title: 'Complete Streets Champion',
    text: 'Honored at the New Jersey Complete Streets Summit.',
    href: '/impact',
  },
]

const benefits: AccordionItem[] = [
  {
    title: 'Business development',
    body: 'More people walking, biking, and riding transit means more customers on local commercial streets.',
    icon: <><path d="M3 9l1.5-5h15L21 9" /><path d="M3 9h18v1.5a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0z" /><path d="M5 13v7h14v-7" /><path d="M10 20v-5h4v5" /></>,
  },
  {
    title: 'Families',
    body: 'Safe routes let kids walk to school and parents get around without needing a car for every trip.',
    icon: <><circle cx="8" cy="7" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M2 21v-2a6 6 0 0112 0v2" /><path d="M14 21v-1.5a3.5 3.5 0 017 0V21" /></>,
  },
  {
    title: 'Housing',
    body: 'Frequent transit makes it possible to live well without the cost of owning a car.',
    icon: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  },
  {
    title: 'Environment',
    body: 'Give people an option besides driving and they’ll take it. Fewer car trips mean cleaner air, lower emissions for the whole county.',
    icon: <><path d="M5 20c0-9 6-15 15-15 0 9-6 15-15 15z" /><path d="M5 20l8-8" /></>,
  },
  {
    title: 'Culture',
    body: 'Better management of our transportation networks and planning creates more space for people to use. Car-free streets and plazas give neighbors room for festivals, markets, and gatherings.',
    icon: <><path d="M9 18V5l11-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="17" cy="16" r="3" /></>,
  },
]

const photos: Photo[] = [
  { src: '/images/photo-menendez-web.jpg', alt: 'HCCS members meeting with Rep. Menendez in Washington', pos: 'center 30%', caption: 'Meeting with Rep. Menendez in Washington, March 2026' },
  { src: '/images/car-path-presser-web.jpg', alt: 'HCCS at a PATH press conference', pos: '55% 40%', caption: 'PATH press conference, May 2026' },
  { src: '/images/photo-rutgers-award-web.jpg', alt: 'HCCS team receiving the Complete Streets Champion award', pos: 'center 38%', caption: 'Complete Streets Champion award,\nRutgers VTC Complete Streets Summit 2026' },
  { src: '/images/car-ebike-rally-web.jpg', alt: 'HCCS members at a rally to fix the e-bike law', pos: 'center 45%', caption: 'Rally to fix the e-bike law in Trenton' },
  { src: '/images/car-bill-signing-web.jpg', alt: 'HCCS members at a bill signing', pos: 'center 40%', caption: 'Mayor Solomon reaffirming Jersey City’s commitment to Vision Zero' },
  { src: '/images/car-rpa-web.jpg', alt: 'HCCS at a Regional Plan Association event', pos: 'center 35%', caption: 'Regional Plan Association event' },
  { src: '/images/car-tabling-601w-web.jpg', alt: 'HCCS table overlooking the Manhattan skyline', pos: 'center 60%', caption: 'Tabling at Jersey City Real Estate Summit' },
]

const nextEvent = { date: 'Nov 1', title: 'Festa Italiana', where: 'GP’s Restaurant, Guttenberg · 12–5 PM' }

const tiles = [
  { title: 'Local groups', text: 'Find the advocacy group in your town.', path: '/coalitions' },
  { title: 'Events', text: `Next: ${nextEvent.title}, ${nextEvent.date}, Guttenberg.`, path: '/calendar' },
  { title: 'Membership', text: 'Fund grassroots organizing year-round.', path: '/membership' },
  { title: 'Newsletter', text: 'What we’re working on, monthly.', path: '/newsletter' },
]

/** Site-relative paths render as router links; full URLs open in a new tab. */
function More({ href, children }: { href: string, children: string }) {
  return href.startsWith('/')
    ? <Link to={href} className="arrow-link">{children}</Link>
    : <a href={href} className="arrow-link" target="_blank" rel="noreferrer">{children}</a>
}

export default function Home() {
  return (
    <>
      <section className={css.hero}>
        <div className={`container ${css.heroGrid}`}>
          <div className={css.heroText}>
            <div className={css.kicker}>Hudson County</div>
            <h1 className={`display ${css.heroTitle}`}>Streets<br />are for<br />people</h1>
            <p className={css.heroLede}>Neighbors organizing for Complete Streets and better transit across Hudson County.</p>
            <Link to="/membership" className={`pill light ${css.heroCta}`}>Get involved</Link>
          </div>
          <div className={css.heroPhoto}>
            <img src="/images/photo-hero-tent-web.jpg" alt="HCCS volunteers at the Hudson County Complete Streets tent on a car-free street" />
          </div>
        </div>
      </section>

      <section className={`container ${css.section}`}>
        <div className={css.explainer}>
          <div className={css.anatomy}>
            <img
              src="/images/anatomy-complete-street-clean-web.jpg"
              alt="Illustration: The Anatomy of a Complete Street, labeling narrow travel lanes, bus shelter, bike parking, protected bike lane, sidewalk, bus island, shade trees, street furniture zone, curb extension, parking, ADA curb ramps, high-visibility crosswalk, and pedestrian lighting"
            />
            <Link to="/our-story" className="arrow-link">About us →</Link>
          </div>
          <div className={css.questions}>
            <div className={css.question}>
              <h2 className="display display-sm">What is a complete street?</h2>
              <p className={css.answer}>
                Complete streets refer to well-designed roadways and greenways that allow people to safely &amp; easily walk, cycle, use transit, or drive.
                <br /><br />
                No stress, no risk of injury, just design that allows all modes of transportation to get where they're going.
              </p>
            </div>
            <div className={css.question}>
              <h2 className="display display-sm">Why are complete streets so important?</h2>
              <p className={css.answer}>
                Because when people can safely get to an area, and that area isn't solely car storage, it becomes somewhere they want to spend time.
                <br /><br />
                In turn, residents will take steps to maximize use of space, pushing for more public parks &amp; plazas, hosting pop-ups &amp; events, all changes that create a sense of community and measurable economic development.
              </p>
            </div>
          </div>
        </div>
        <h2 className={`display display-md ${css.transitHead}`}>But complete streets can only exist when there's effective transit.</h2>
        <div className={css.campaigns}>
          {campaignCards.map(c => (
            <Link key={c.path} to={c.path} className={css.campaign}>
              <div className={css.logoCard}><img src={c.logo} alt={c.name} /></div>
              <span className="arrow-link">Explore campaign →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={`container ${css.section}`}>
        <div className={css.headRow}>
          <h2 className="display display-lg green">See the impact we're making</h2>
          <Link to="/impact" className="arrow-link">See our impact →</Link>
        </div>
        <div className={css.impact}>
          {impact.map(card => (
            <div key={card.title} className={css.impactCard}>
              <div className="eyebrow">{card.label}</div>
              <div className={`display ${css.impactTitle}`}>{card.title}</div>
              <div className={css.impactText}>{card.text}</div>
              <More href={card.href}>Read the story →</More>
            </div>
          ))}
        </div>
      </section>

      <section className={`container ${css.section}`}>
        <h2 className="display display-lg green">A rising tide lifts all ships,<br />so does better transportation</h2>
        <Accordion items={benefits} />
      </section>

      <section className={css.section}>
        <h2 className="container display display-lg green">From Hudson to DC &amp; everywhere in between, we're there</h2>
        <PhotoCarousel photos={photos} />
      </section>

      <section className={`container ${css.section} ${css.last}`}>
        <div className={css.pair}>
          <Link to="/calendar" className={css.event}>
            <div className="eyebrow">Next up · {nextEvent.date}</div>
            <div className="display display-sm">{nextEvent.title}</div>
            <div className={css.eventWhere}>{nextEvent.where}</div>
          </Link>
          <SignupBox />
        </div>
        <div className={css.tiles}>
          {tiles.map(t => (
            <Link key={t.title} to={t.path} className={css.tile}>
              <div className={`display ${css.tileTitle}`}>{t.title}</div>
              <div className={css.tileText}>{t.text}</div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
