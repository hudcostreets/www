import { Link } from 'react-router'
import { InfoCard, InfoCards, InfoText } from '../components/InfoCards'
import PageHeader from '../components/PageHeader'
import { Row, RowList, RowTitle } from '../components/RowList'
import css from './impact.module.scss'

interface Story {
  /** Date and/or topic, shown as an eyebrow. */
  when: string
  title: string
  text: string
  /** A site path (`/…`) or an outside URL, which opens in a new tab. */
  href: string
  cta: string
}

const victories: Story[] = [
  {
    when: '2026 · Transit',
    title: 'PATH service improvements secured',
    text: 'After years of advocacy and mobilizing thousands of Hudson County residents, the Port Authority committed to significant PATH service improvements — a direct result of our A Better PATH campaign and the 5,000+ petition signers who demanded change.',
    href: '/a-better-path',
    cta: 'Read the story →',
  },
  {
    when: '2026 · Civic Engagement',
    title: 'North Jersey Transit Forum',
    text: 'We organized the first-ever North Jersey Transit Forum, bringing together NJ TRANSIT leadership, elected officials, and hundreds of residents to build a unified vision for regional mobility — keynoted by NJ TRANSIT Chair Priya Jain.',
    href: 'https://hudcostreets.org/2026-transit-forum',
    cta: 'Read the story →',
  },
  {
    when: '2026 · Highway · Policy',
    title: 'Turnpike expansion stopped',
    text: 'Governor Sherrill chose the "One Bridge Solution" over a $10.7 billion highway expansion. As part of the Turnpike Trap coalition, HCCS helped stop a plan that would have repeated decades of failed road-widening policy.',
    href: 'https://turnpiketrap.org',
    cta: 'Read the story →',
  },
  {
    when: '2025 · Bike Infrastructure',
    title: 'River Road protected bike lane upgraded',
    text: 'Supported the new River Road protected bike lane–the first protected bike lane segment on a county road outside of a park!',
    href: 'https://newsletter.hudcostreets.org/archive/october-2025-latest-advocacy-news-and-membership/',
    cta: 'Read the story →',
  },
  {
    when: '2026 · Better Buses',
    title: 'JFK Bus Rapid Transit study',
    text: 'Secured a County commitment to study BRT on JFK.',
    href: 'https://www.insidernj.com/press-release/hudson-county-executive-craig-guy-statement-on-possible-bus-rapid-transit-route-on-jfk-boulevard/',
    cta: 'Read the story →',
  },
  {
    when: '2025 · Bike Infrastructure',
    title: '14th St. Viaduct protected bike lane & pedestrian path',
    text: 'County Executive announced that Hudson County will award a contract to design and build a shared use path on the 14th Street Viaduct.',
    href: '/vision-zero/14th-st-viaduct',
    cta: 'Read the story →',
  },
]

const awards = [
  {
    title: '2026 · Complete Streets Champion Award - Rutgers VTC',
    text: 'Awarded by Rutgers University Vorhees Transportation Center at their 2026 Complete Streets Summit.',
  },
  {
    title: '2026 · $50,000 Grant Recipient — Newport 40 Years',
    text: 'Awarded by Newport with the backing of the LeFrak and Simon families to recognize the non-profit efforts of HCCS and 39 other non-profits doing work in Jersey City.',
  },
  {
    title: '2024 · Marty Epstein Advocate of the Year Award',
    text: 'Awarded by the New Jersey Bike & Walk Coalition at the 2024 Bike & Walk Summit.',
  },
  {
    title: '2023 · $25,000 Grant Recipient — NJ Climate Change Resource Center at Rutgers',
    text: 'Awarded by the New Jersey Climate Change Resource Center at Rutgers University in recognition of our work connecting transportation equity with climate resilience in Hudson County.',
  },
]

const events: Story[] = [
  {
    when: 'Oct 22, 2026',
    title: 'State of the Streets 2026',
    text: 'Our annual community fundraiser at The View Lincoln Park. Looking back on the wins of the past year and what to prioritize in 2027.',
    href: 'https://hudcostreets.org/events/2026-sots',
    cta: 'RSVP →',
  },
  {
    when: '2026',
    title: 'North Jersey Transit Forum',
    text: 'North Jersey\'s first regional transit forum, convening NJ TRANSIT leadership, elected officials, and hundreds of residents.',
    href: 'https://hudcostreets.org/2026-transit-forum',
    cta: 'Learn more →',
  },
]

const press = [
  {
    source: 'NJBIZ · May 2026',
    href: 'https://njbiz.com/path-restores-daily-service-all-lines-25-years/',
    headline: 'PATH restores all lines to daily service after 25 years',
  },
  {
    source: 'NJ.com · Sep 2026',
    href: 'https://www.nj.com/traffic/2026/09/heres-when-the-250m-hudson-bergen-light-rail-upgrade-work-will-begin.html',
    headline: 'Here\'s when the $250M Hudson-Bergen Light Rail upgrade work will begin',
  },
  {
    source: 'Hudson County View · Apr 2026',
    href: 'https://hudsoncountyview.com/hudson-county-awards-150k-contract-for-kennedy-boulevard-brt-feasibility-study/',
    headline: 'Hudson County awards $150k contract for Kennedy Boulevard BRT feasibility study',
  },
  {
    source: 'Hudson County Complete Streets',
    href: 'https://hudcostreets.org/news/press-release-path-win',
    headline: 'Press release: our big win for better PATH service',
  },
]

const brandAssets = [
  { file: 'brand-hccs-logo.png', name: 'Hudson County Complete Streets', kind: 'Primary logo', alt: 'Hudson County Complete Streets primary logo' },
  { file: 'brand-sticker.png', name: 'Streets Are For People', kind: 'Sticker', alt: 'Streets Are For People sticker' },
  { file: 'brand-abp.png', name: 'A Better PATH', kind: 'Campaign logo', alt: 'A Better PATH campaign logo' },
  { file: 'brand-blr.png', name: 'Better Light Rail', kind: 'Campaign logo', alt: 'Better Light Rail campaign logo' },
  { file: 'brand-better-buses.png', name: 'Better Buses', kind: 'Campaign logo', alt: 'Better Buses campaign logo' },
]

function Stories({ stories }: { stories: Story[] }) {
  return (
    <div className={css.stories}>
      {stories.map(s => (
        <div key={s.title} className={css.story}>
          <div className="eyebrow">{s.when}</div>
          <div className={css.storyBody}>
            <h3 className={`display ${css.storyTitle}`}>{s.title}</h3>
            <p className={css.storyText}>{s.text}</p>
          </div>
          {s.href.startsWith('/')
            ? <Link to={s.href} className={css.storyLink}>{s.cta}</Link>
            : <a href={s.href} target="_blank" rel="noreferrer" className={css.storyLink}>{s.cta}</a>}
        </div>
      ))}
    </div>
  )
}

export default function Impact() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Impact & Events' }]} current="" title="Impact & events">
        <p className="lede">
          From safer streets and better transit to statewide coalition victories — here's what we've accomplished
          together for Hudson County, the events where we organize, and our press coverage.
        </p>
      </PageHeader>

      <section className="container section">
        <h2 className="display display-56 green">Victories & milestones</h2>
        <Stories stories={victories} />
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Awards & recognition</h2>
        <RowList ruled>
          {awards.map(a => <Row key={a.title} head={<RowTitle>{a.title}</RowTitle>}>{a.text}</Row>)}
        </RowList>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Events</h2>
        <Stories stories={events} />
      </section>

      <section className="container section">
        <h2 className="display display-56 green">In the news</h2>
        <RowList ruled>
          {press.map(p => <Row key={p.href} head={<RowTitle href={p.href}>{p.source}</RowTitle>}>{p.headline}</Row>)}
        </RowList>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Media contact</h2>
        <InfoCards columns={2}>
          <InfoCard title="Press inquiries">
            <InfoText>Jack McKee, Campaigns Manager<br /><a href="mailto:jack@hudcostreets.org">jack@hudcostreets.org</a></InfoText>
          </InfoCard>
          <InfoCard title="Brand assets">
            <InfoText>Logos and campaign graphics for press use.</InfoText>
            <a href="#brand-assets" className={css.jump}>See logos below ↓</a>
          </InfoCard>
        </InfoCards>
      </section>

      <section id="brand-assets" className={`container section ${css.brand}`}>
        <h2 className="display display-56 green">Brand assets</h2>
        <div className={css.assets}>
          {brandAssets.map(a => (
            <div key={a.file} className={css.asset}>
              <div className={css.assetImage}>
                <img src={`/images/${a.file}`} alt={a.alt} loading="lazy" />
              </div>
              <div className={css.assetLabel}>
                <div className={`display ${css.assetName}`}>{a.name}</div>
                <div className={css.assetKind}>{a.kind}</div>
              </div>
              <a href={`/images/${a.file}`} download className={css.download}>Download PNG ↓</a>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
