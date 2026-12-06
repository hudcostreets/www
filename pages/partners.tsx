import LogoCards, { type LogoCardItem } from '../components/LogoCards'
import PageHeader from '../components/PageHeader'

const partners: LogoCardItem[] = [
  { name: 'Bike JC', href: 'https://www.bikejc.org', logo: '/images/partner-bike-jc.jpg' },
  { name: 'Bike Hoboken', href: 'https://bikehoboken.org', logo: '/images/partner-bike-hoboken.png' },
  { name: 'Bayonne Green', logo: '/images/partner-bayonne-green.png' },
  { name: 'Safe Streets JC', href: 'https://safestreetsjc.org', logo: '/images/partner-safe-streets-jc.jpg' },
  { name: 'Bike North Bergen', href: 'https://bikenorthbergen.org', logo: '/images/partner-bnb.png' },
  { name: 'WeeBiken', href: 'https://weebiken.org', logo: '/images/partner-weebiken.png' },
  { name: 'Bergen County Complete Streets', href: 'https://www.bergencostreets.org', logo: '/images/partner-bccs.png' },
  { name: 'NoHu' },
  { name: 'NJ Bike & Walk Coalition', href: 'https://njbwc.org', logo: '/images/partner-njbwc.jpg', alt: 'New Jersey Bike & Walk Coalition logo' },
  { name: 'The Embankment', href: 'https://www.embankment.org', logo: '/images/partner-embankment.png' },
  { name: 'Bergen Arches', href: 'https://bergenarches.org', logo: '/images/partner-bergen-arches.png' },
  { name: 'East Coast Greenway', href: 'https://greenway.org', logo: '/images/partner-ecg.png', alt: 'East Coast Greenway Alliance logo' },
  { name: 'Sustainable JC', href: 'https://www.sustainablejc.org', logo: '/images/partner-sjc.jpg', alt: 'Sustainable JC logo: A Collaborative Network', rounded: true },
  { name: 'Food & Water Watch', href: 'https://www.foodandwaterwatch.org', logo: '/images/partner-fww.png', alt: 'Food & Water Watch logo: Fight like you live here.' },
  { name: 'Empower NJ', href: 'https://empowernewjersey.com', logo: '/images/partner-empower-nj.jpg', alt: 'Empower NJ logo: No Fossil Fuel Projects' },
  { name: 'Effective Transit Alliance', href: 'https://effectivetransit.org', logo: '/images/partner-eta.png', rounded: true },
  { name: 'Tri-State Transportation Campaign', href: 'https://tstc.org', logo: '/images/partner-tstc.png' },
  { name: 'RPA', href: 'https://rpa.org', logo: '/images/partner-rpa.png', alt: 'Regional Plan Association logo' },
]

export default function Partners() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Partners' }]} current="" title="Our partners">
        <p className="lede">Local groups and regional organizations we work alongside.</p>
      </PageHeader>
      <section className="container section">
        <LogoCards items={partners} />
      </section>
    </div>
  )
}
