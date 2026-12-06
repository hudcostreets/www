import { type ReactNode, useId, useState } from 'react'
import { Link } from 'react-router'
import css from './index.module.scss'
import { Callout } from './parts'

const PETITION = 'https://actionnetwork.org/petitions/6f18fd3b95a36a70908f3adcfbbd2c91a6a3c31a'

interface Project {
  path: string
  title: string
  blurb: string
  image: string
  alt: string
  /** CSS `object-position` for the thumbnail crop. */
  pos: string
  /** Photos run edge to edge; maps get a hairline border. */
  photo?: boolean
}

const projects: Project[] = [
  {
    path: '/vision-zero/boulevard-east',
    title: 'Boulevard East',
    blurb: 'Build the federally funded protected cycle track.',
    image: '/images/blvde-project-route.jpg',
    alt: 'Boulevard East project route map',
    pos: 'center 45%',
  },
  {
    path: '/vision-zero/14th-st-viaduct',
    title: '14th St. Viaduct',
    blurb: 'A viaduct that works for all.',
    image: '/images/viaduct-aerial.jpg',
    alt: 'Aerial view of the 14th Street Viaduct',
    pos: 'center 62%',
    photo: true,
  },
  {
    path: '/vision-zero/paterson-plank-road',
    title: 'Paterson Plank Road',
    blurb: 'Paterson Plank Road (CR 681), from Harrison Street in Hoboken to Manhattan Avenue in Union City.',
    image: '/images/ppr-location-map.jpg',
    alt: 'Paterson Plank Road project location map',
    pos: '45% 50%',
  },
  {
    path: '/vision-zero/jfk-blvd-pavonia',
    title: 'JFK Blvd: Pavonia to St. Paul’s',
    blurb: 'John F. Kennedy Boulevard (CR 501) in Jersey City, from Pavonia Avenue at Journal Square to St. Paul’s Avenue.',
    image: '/images/jfk-safety-north-map.jpg',
    alt: 'JFK Boulevard from Pavonia Ave to St. Paul’s Ave map',
    pos: '50% 50%',
  },
  {
    path: '/vision-zero/jfk-blvd-route-139',
    title: 'JFK Blvd: Route 139 to Secaucus Rd',
    blurb: 'John F. Kennedy Boulevard (CR 501) in Jersey City, from Route 139 to Secaucus Road.',
    image: '/images/jfk-139-secaucus-map.jpg',
    alt: 'JFK Boulevard from Route 139 to Secaucus Road map',
    pos: '50% 50%',
  },
  {
    path: '/vision-zero/willow-avenue',
    title: 'Hoboken: Willow Avenue',
    blurb: 'Willow Avenue in Hoboken, from 11th Street to 16th Street.',
    image: '/images/hoboken-willow-map.jpg',
    alt: 'Willow Avenue project area map',
    pos: '50% 28%',
  },
  {
    path: '/vision-zero/braddock-park',
    title: 'Blvd East: Braddock Park',
    blurb: 'JFK Boulevard East through James J. Braddock North Hudson Park in North Bergen.',
    image: '/images/blvde-braddock-map.jpg',
    alt: 'Blvd East Braddock Park location map',
    pos: '60% 50%',
  },
  {
    path: '/vision-zero/clay-bridge-st-bridges',
    title: 'Clay & Bridge St. Bridges',
    blurb: 'The Clay Street and Bridge Street bridges over the Passaic River, connecting Newark with East Newark and Harrison.',
    image: '/images/clay-bridge-map.jpg',
    alt: 'Clay St. and Bridge St. bridges location map',
    pos: '48% 50%',
  },
  {
    path: '/vision-zero/bike-network',
    title: 'Hudson County Bike Network',
    blurb: 'A connected network of bike routes linking every Hudson County municipality.',
    image: '/images/hc-bike-network-map.jpg',
    alt: 'Hudson County bike network map',
    pos: '50% 50%',
  },
  {
    path: '/vision-zero/route-139',
    title: 'Fix Route 139',
    blurb: 'Route 139 Upper is a state highway that divides two densely-populated pedestrian-centered neighborhoods in Jersey City: Journal Square and The Heights.',
    image: '/images/route139-project-hero.jpg',
    alt: 'Project 139: aerial view of Route 139 in Jersey City',
    pos: '50% 50%',
  },
]

const principles = [
  'Traffic deaths and injuries are preventable.',
  'The system, not individual actors, is responsible for safety.',
  'People make mistakes. Transportation systems must be forgiving and designed with human error in mind.',
  'Saving lives is not expensive.',
  'Speed kills. Speed is the single most important factor in crash severity.',
]

const codeOfConduct = [
  'Pedestrians first. When we see a pedestrian crossing the street, we yield the right of way.',
  'Ride in the road. If the sidewalk is the only safe option, we reduce our speed to walking speed or we walk our bike.',
  'Ride with traffic, i.e. avoid wrong-way riding or “salmoning.”',
  'Use hand signals when turning.',
  'Call out when passing a pedestrian or another cyclist.',
  'At night, we will do our best to be visible, using lights and/or reflectors.',
]

const faqs: { q: string, a: ReactNode }[] = [
  {
    q: 'Why do cyclists ride in the middle of the lane?',
    a: <>
      <p>
        One simple answer is: the door zone. Every year thousands of cyclists are struck by people opening car doors
        from the inside of the vehicle. The law says: “Every person riding a bicycle on a roadway shall ride as near to
        the right roadside as practicable, exercising due care when passing a standing vehicle.” For this reason, it is
        safer to ride at least 3 ft from parked vehicles.
      </p>
      <p>
        In addition to the door zone, riders may try to avoid potholes, debris, drainage grates and other obstacles that
        can cause a flat or crash. They may also be getting ready to turn. Finally, a rider may take the middle of the
        lane to signal to a driver behind that it is not safe to pass because the road is too narrow to allow for a 4-ft
        buffer.
      </p>
    </>,
  },
  {
    q: 'Why do cyclists run red lights?',
    a: <>
      <p>
        Cyclists should stop at red lights. Occasionally, it is safer to stop and then proceed than to remain at the
        intersection. For example, if a cyclist has stopped in a lane that permits a right turn on red, it may be safer
        to clear the way than to obstruct the lane. For this reason, many cyclists follow the “safety stop” guideline.
        Also known as the “Idaho Stop” or “Delaware Yield”, this law allows cyclists to treat red lights as stop signs
        and stop signs as yield signs.
      </p>
      <p>
        Although not a New Jersey law, nine states have passed a version of the “safety stop” bill, and it has
        been <a href="https://www.nysenate.gov/legislation/bills/2021/S920" target="_blank" rel="noreferrer">proposed in New York</a>.
        Studies have indicated a 14.5%-23% decrease in injuries after “safety stop” laws were enacted, allowing cyclists
        to treat red lights as stop signs and stop signs as yield signs.
      </p>
    </>,
  },
  {
    q: 'Why do cyclists ride on the sidewalk?',
    a: <p>
      Cyclists should ride on the street, unless they are age 7 and under. Children may ride on the sidewalk. However,
      on some streets, traffic is too fast and dangerous for cyclists to ride on the street. In this case, if a cyclist
      rides on the sidewalk, they should reduce their speed to walking speed (4mph). This is why separate lanes of
      travel, e.g. bike lanes, are best for pedestrians, drivers and cyclists. Cycle paths reduce dangerous conditions
      and driver liabilities.
    </p>,
  },
  {
    q: 'Why do you choose cycling over driving?',
    a: <ul>
      <li>For short distances, it’s faster.</li>
      <li>It’s cheaper.</li>
      <li>It’s often safer (most crashes are vehicle-on-vehicle).</li>
      <li>It’s healthier.</li>
      <li>It’s liability-free; driving is a high-liability activity.</li>
      <li>It’s easier / more convenient to park.</li>
      <li>It’s better for the environment.</li>
      <li>It’s more enjoyable.</li>
      <li>It’s the only option.</li>
      <li>It promotes social, neighborhood, and community connections.</li>
    </ul>,
  },
  {
    q: 'Why don’t some cyclists wear a helmet?',
    a: <p>
      Helmets are crucial protection against traumatic brain injury. But we have found that drivers sometimes see us as
      more “human” when our heads and faces are visible.
    </p>,
  },
  {
    q: 'I just have to make a quick stop. Can I park in the bike lane?',
    a: <p>
      No. When a vehicle stops in the bike lane, they put all cyclists coming behind them in danger and create
      liabilities for other drivers by forcing cyclists into the vehicular lane.
    </p>,
  },
]

const resources = [
  { label: 'Vision Zero NJ Alliance', href: 'https://www.visionzero4nj.org/' },
  { label: 'Vision Zero Network', href: 'https://visionzeronetwork.org/about/what-is-vision-zero/' },
  { label: 'Driving Towards Zero Deaths NJ', href: 'https://www.saferoadsforallnj.com/' },
  { label: 'Road to Zero', href: 'https://www.nsc.org/road/resources/road-to-zero/road-to-zero-home' },
]

/** Questions that open one at a time. */
function Faq() {
  const [open, setOpen] = useState(-1)
  const id = useId()
  return (
    <div className={css.faq}>
      {faqs.map((f, i) => {
        const isOpen = open === i
        return (
          <div key={f.q} className={css.faqItem}>
            <h3>
              <button
                className={css.faqQ}
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span>{f.q}</span>
                <span className={css.faqSign} aria-hidden>{isOpen ? '−' : '+'}</span>
              </button>
            </h3>
            {isOpen && <div id={`${id}-${i}`} className={css.faqA}>{f.a}</div>}
          </div>
        )
      })}
    </div>
  )
}

export default function VisionZero() {
  return (
    <div className="page">
      <header className={`container ${css.header}`}>
        <nav className={css.crumbs} aria-label="Breadcrumb">
          Campaigns / <span className={css.here}>Vision Zero</span>
        </nav>
        <div className={css.titleRow}>
          <h1 className="display display-88">Vision Zero</h1>
          <img src="/images/hcvz-logo.png" alt="Hudson County Vision Zero" className={css.logo} />
        </div>
        <p className="lede">
          HCCS is a proud member of the Hudson County Vision Zero task force, making the path towards zero traffic deaths
          and serious injury in Hudson County.
        </p>
        <hr className={css.rule} />
      </header>

      <section className={`container ${css.alertSection}`}>
        <div className={css.alert}>
          <div className={`display ${css.alertBadge}`}>Action alert!</div>
          <img src="/images/hcvz-logo.png" alt="Hudson County Vision Zero" className={css.alertLogo} />
          <div className={css.alertText}>
            <div className={`display ${css.alertTitle}`}>Safety-first standard for Hudson County transportation projects</div>
            <div className={css.alertBlurb}>
              Ask the Board of Commissioners and the County Executive to make safety-first the standard on every County
              road project.
            </div>
          </div>
          <a href={PETITION} target="_blank" rel="noreferrer" className={css.alertButton}>Sign the petition ↗</a>
        </div>
      </section>

      <section className={`container ${css.projectsSection}`}>
        <h2 className="display display-56 green">Vision Zero campaigns &amp; projects</h2>
        <p className={`prose ${css.projectsIntro}`}>
          Click on each project to learn what's proposed, our grade, our ideal project, and any actions you can take to
          help.
        </p>
        <div className={css.projects}>
          {projects.map(p => (
            <Link key={p.path} to={p.path} className={css.project}>
              <div className={`${css.thumb} ${p.photo ? '' : css.map}`}>
                <img src={p.image} alt={p.alt} style={{ objectPosition: p.pos }} loading="lazy" />
              </div>
              <div className={css.projectLabel}>Vision Zero</div>
              <div className={`display ${css.projectTitle}`}>{p.title}</div>
              <div className={css.projectBlurb}>{p.blurb}</div>
              <span className={css.explore}>Explore campaign →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">The five principles of Vision Zero</h2>
        <ol className={css.principles}>
          {principles.map((p, i) => (
            <li key={i}>
              <span className={`display ${css.principleNum}`}>{String(i + 1).padStart(2, '0')}</span>
              <span>{p}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="container section">
        <Callout
          label="Jan 2025 · Milestone"
          title="Hudson County Vision Zero Safety Action Plan"
          link={{ href: 'https://www.hcnj.us/visionzero/safety-plan/', label: 'Read the plan →' }}
        >
          Hudson County has been awarded a Federal Safe Streets for All (SS4A) planning grant of $480,000 in order to
          develop the Hudson County Vision Zero Safety Action Plan. The County launched a Vision Zero Task Force on August
          2023 which includes members of Hudson County Complete Streets. The Vision Zero Safety Action Plan was released
          on January 2025.
        </Callout>
      </section>

      <section className="container section">
        <h2 className="display display-44 green">Cyclists' code of conduct</h2>
        <ol className={css.conduct}>
          {codeOfConduct.map((c, i) => <li key={i}>{c}</li>)}
        </ol>
      </section>

      <section className={`container section ${css.faqResources}`}>
        <div className={css.column}>
          <h2 className="display display-44 green">Frequently asked questions</h2>
          <Faq />
        </div>
        <div className={css.column}>
          <h2 className="display display-44 green">Resources</h2>
          <div className={css.resources}>
            {resources.map(r => (
              <a key={r.href} href={r.href} target="_blank" rel="noreferrer" className={css.resource}>
                <span>{r.label}</span>
                <span className="green" aria-hidden>↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
