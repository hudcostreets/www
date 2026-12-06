import LogoCards, { type LogoCardItem } from '../components/LogoCards'
import PageHeader from '../components/PageHeader'

const sponsors: LogoCardItem[] = [
  { name: 'Hugo Neu', href: 'http://www.hugoneu.com/' },
  { name: 'Lyft', href: 'https://www.lyft.com/' },
  { name: 'NJ Climate Change Resource Center at Rutgers', href: 'https://njclimateresourcecenter.rutgers.edu/' },
  { name: 'New Jersey Policy Perspective', href: 'https://www.njpp.org/' },
  { name: 'Exchange Place Alliance', href: 'https://www.exchangeplacealliance.com/' },
  { name: 'Pegasus Partners', href: 'https://pegasuspartnersllc.com/' },
  { name: 'Vaccaro Law', href: 'https://vaccaro-law.com/' },
  { name: 'LeFrak', href: 'https://www.lefrak.com/' },
]

export default function Sponsorship() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Support' }]} title="Sponsorship">
        <p className="lede">Partner with us to build safer, more connected streets across Hudson County.</p>
        <a href="mailto:board@hudcostreets.org" className="pill">Contact board@hudcostreets.org</a>
      </PageHeader>
      <section className="container section">
        <h2 className="display display-56 green">Our sponsors</h2>
        <LogoCards items={sponsors} columns={4} small />
      </section>
    </div>
  )
}
