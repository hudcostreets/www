import Figure from '../components/Figure'
import PageHeader from '../components/PageHeader'
import { Row, RowList } from '../components/RowList'
import css from './library.module.scss'

interface Shelf {
  name: string
  links: { title: string, href: string }[]
}

/** Documents and project sites, by who's behind them. Local PDFs live in `public/docs/library/`. */
const sections: { title: string, shelves: Shelf[] }[] = [
  { title: 'County', shelves: [
    { name: 'Documents', links: [
      { title: 'Complete Streets Resolution', href: '/docs/library/hudson-county-complete-streets-resolution-2012.pdf' },
      { title: 'Vision Zero Safety Action Plan Resolution', href: '/docs/library/vision-zero-safety-plan-rfp-resolution-2023.pdf' },
    ] },
    { name: 'Projects', links: [
      { title: 'Hudson County Vision Zero Safety Action Plan', href: 'https://www.hcnj.us/visionzero/safety-plan/' },
      { title: 'Hudson County Safety Improvements Projects', href: 'https://www.hudsoncountysafetyimprovements.com' },
      { title: 'Meadowlands Parkway Bridge', href: 'https://www.meadowlandsparkwaybridge.com/' },
      { title: 'JFK Pavonia to St. Paul’s Avenue', href: 'https://www.jfkblvdproject.com' },
      { title: 'West Hudson Circulation Study', href: 'https://www.hcnj.us/westhudson-circulation-study/' },
      { title: 'Bridge Street Bridge', href: 'https://www.bridgestreetbridge.com/' },
    ] },
  ] },
  { title: 'Municipalities', shelves: [
    { name: 'Projects', links: [
      { title: 'Harrison Streets for All', href: 'https://sites.google.com/mbakercorp.com/harrison-streets-for-all/home' },
      { title: 'BIKENewark Plan', href: 'https://sites.google.com/bikenewarknj.com/home' },
    ] },
  ] },
  { title: 'Agencies', shelves: [
    { name: 'NJDOT', links: [{ title: 'Route 139 Parks', href: 'https://www.route139parks.com/' }] },
    { name: 'NJ Sports and Exposition Authority (NJSEA)', links: [
      { title: 'Meadowlands Action Safety Plan', href: 'https://www.map4s.com/' },
      { title: 'NJSEA', href: 'https://www.njsea.com/who-we-are/' },
    ] },
    { name: 'NJ TRANSIT', links: [{ title: 'HBLR 440 Extension', href: 'https://hblr440.com' }] },
    { name: 'Port Authority', links: [
      { title: 'Midtown Bus Terminal Replacement', href: 'https://www.panynj.gov/bus-terminals/en/port-authority/planning-level-scoping-process-pabt.html' },
    ] },
    { name: 'USDOT', links: [{ title: 'Complete Streets in FHWA', href: 'https://highways.dot.gov/complete-streets' }] },
  ] },
  { title: 'Regional groups and resources', shelves: [
    { name: 'Regional Groups', links: [
      { title: 'New Jersey Bike & Walk Coalition', href: 'https://njbwc.org' },
      { title: 'Bergen County Complete Streets', href: 'https://www.bergencostreets.org' },
    ] },
    { name: 'Resources', links: [
      { title: 'HudsonTMA', href: 'https://hudsontma.org' },
      { title: 'NJ Bicycle & Pedestrian Resource Center', href: 'https://njbikeped.org/about-complete-streets-in-nj/' },
    ] },
  ] },
]

export default function Library() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Data', path: '/data' }]} title="Library and archives">
        <p className="lede">Resolutions, plans and project sites from the county, its towns, and the agencies that shape Hudson County’s streets.</p>
      </PageHeader>
      <section className="container section">
        <Figure src="/images/library/library.jpg" alt="Bike racks full of bicycles at the edge of a park" large />
      </section>
      {sections.map(section => (
        <section key={section.title} className="container section">
          <h2 className="display display-56 green">{section.title}</h2>
          <RowList ruled>
            {section.shelves.map(shelf => (
              <Row key={shelf.name} head={<div className={css.shelf}>{shelf.name}</div>}>
                <ul className={css.links}>
                  {shelf.links.map(l => (
                    <li key={l.href}>
                      <a href={l.href} target="_blank" rel="noreferrer">{l.title}{l.href.startsWith('/') ? '' : ' ↗'}</a>
                    </li>
                  ))}
                </ul>
              </Row>
            ))}
          </RowList>
        </section>
      ))}
    </div>
  )
}
