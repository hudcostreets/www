import ImageCards, { type ImageCard } from '../components/ImageCards'
import PageHeader from '../components/PageHeader'

const active: ImageCard[] = [
  {
    title: 'Port Authority / PATH',
    text: 'Mobilizing to ask the Port Authority for 5-minute off-peak PATH train frequency and extending the PATH to Newark Airport.',
    image: '/images/advocacy/path.jpg',
    alt: 'Crowded PATH platform, with an "A Better PATH: Frequent Trains & Airport Access" banner',
    link: { href: '/a-better-path', label: 'More' },
  },
  {
    title: 'Better Light Rail',
    text: 'The Hudson-Bergen Light Rail is the 6th busiest light rail system in the country yet it hasn’t been expanded since 2011. Northern NJ’s rail legacy deserves a modern revival. We need frequent, reliable service and connected communities now.',
    image: '/images/advocacy/light-rail.jpg',
    alt: 'A Hudson-Bergen Light Rail train at a downtown Jersey City crossing',
    link: { href: '/better-light-rail', label: 'More' },
  },
  {
    title: 'Turnpike Trap',
    text: 'NJDOT and NJTA want to spend $10.7 billion just to repeat decades of failed policies. Grassroots organizations from around New Jersey are standing together to put a stop to the proposed widening of the I78 extension’s approach to the Holland Tunnel.',
    image: '/images/advocacy/turnpike-trap.jpg',
    alt: 'Traffic backed up at the Holland Tunnel approach in Jersey City',
    link: { href: 'https://turnpiketrap.org', label: 'More' },
  },
  {
    title: '14th St. Viaduct',
    text: 'A temporary barrier protection was erected for installation of a new sidewalk guardrail. This has created a safe cycling path as a result. We are calling on officials to keep the protected barriers permanent after construction of the sidewalk guardrail is completed.',
    image: '/images/advocacy/14th-st-viaduct.jpg',
    alt: 'The 14th St. Viaduct, with a temporary barrier between traffic and the shoulder',
    link: { href: '/vision-zero/14th-st-viaduct', label: 'More' },
  },
  {
    title: '#FixJFKBlvd',
    text: 'Known as the Boulevard of Death, JFK Boulevard is a county road that is a hazard to all road users. It is impossible to cross with its wide lanes that encourages speeding, there are dangerous left turns and the bus service running along it leaves much to be desired.',
    image: '/images/fixjfkblvd/demo-project.jpg',
    alt: 'Aerial view of JFK Boulevard with a demonstration safety project',
    link: { href: '/fixjfkblvd', label: 'More' },
  },
  {
    title: '#Fix139',
    text: 'Route 139 Upper is a state highway that divides two densely-populated pedestrian-centered neighborhoods in Jersey City: Journal Square and The Heights.',
    image: '/images/advocacy/fix-139.jpg',
    alt: '#Fix139: Say no to a dangerous highway dividing our communities',
    contain: true,
    link: { href: '/vision-zero/route-139', label: 'More' },
  },
  {
    title: 'JFK Boulevard East',
    text: 'Currently, there is federal funding and a design earmarked for a protected cycle track on Boulevard East. A multi-use cycle track would provide safety for all types of active modes of transportation to thousands of people along this corridor of overburdened communities. However, local officials have not committed to the bike lane.',
    image: '/images/advocacy/boulevard-east.jpg',
    alt: 'Rendering of Boulevard East with a protected two-way cycle track',
    link: { href: '/vision-zero/boulevard-east', label: 'More' },
  },
]

const inProgress: ImageCard[] = [
  {
    title: 'JC Bike Network',
    text: 'The 2019 Master Plan aims to provide a connected bicycle network all around Jersey City.',
    image: '/images/advocacy/jc-bike-network.jpg',
    alt: 'Cover of the 2019 Jersey City Bicycle Master Plan, "Let’s Ride JC"',
    link: { href: 'https://bikejc.github.io/bike-master-plan', label: 'More' },
  },
  {
    title: 'The Green Circuit',
    text: '5 miles circumnavigating the City of Hoboken.',
    image: '/images/advocacy/green-circuit.jpg',
    alt: 'A green-painted two-way bike lane along Hoboken’s Sinatra Drive',
    link: { href: 'https://streetdesign-cityofhoboken.opendata.arcgis.com', label: 'More' },
  },
  {
    title: 'The Greenway',
    text: 'The Greenway will offer residents of these communities 9 miles of easy access to nature and recreation.',
    image: '/images/advocacy/greenway.jpg',
    alt: 'Map of the Essex-Hudson Greenway route from Montclair to Jersey City',
    link: { href: 'https://dep.nj.gov/greenway/', label: 'More' },
  },
]

const future: ImageCard[] = [
  {
    title: 'River Road',
    text: '9 miles from Weehawken through West New York, Guttenberg, North Bergen, Edgewater, and Fort Lee to the George Washington Bridge.',
    image: '/images/advocacy/river-road.jpg',
    alt: 'River Road, a wide four-lane road',
  },
  {
    title: 'Tonnelle Avenue',
    text: 'A major north and south state road spanning from North Bergen to Jersey City. Coming soon.',
    image: '/images/advocacy/tonnelle-avenue.jpg',
    alt: 'Tonnelle Avenue (US 1-9), a wide state highway lined with utility poles',
  },
]

export default function Advocacy() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }]} title="Advocacy">
        <p className="lede">Our campaigns for safer streets and better transit across Hudson County, and the projects we’re watching next.</p>
      </PageHeader>
      <section className="container section">
        <h2 className="display display-56 green">Active campaigns</h2>
        <ImageCards items={active} />
      </section>
      <section className="container section">
        <h2 className="display display-56 green">Development in progress</h2>
        <ImageCards items={inProgress} />
      </section>
      <section className="container section">
        <h2 className="display display-56 green">Future projects</h2>
        <ImageCards items={future} />
      </section>
    </div>
  )
}
