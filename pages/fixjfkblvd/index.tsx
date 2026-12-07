import { Link } from 'react-router'
import CampaignCallout from '../../components/CampaignCallout'
import Figure from '../../components/Figure'
import PageHeader from '../../components/PageHeader'
import { Row, RowList } from '../../components/RowList'
import css from './index.module.scss'

const NACTO = 'https://nacto.org/publication/transit-street-design-guide/transit-lanes-transitways/transit-lanes/offset-transit-lane/'

const coverage = [
  { date: '7/30/25', title: 'Hudson County Executive Craig Guy Statement on Possible Bus Rapid Transit Route on JFK Boulevard', href: 'https://www.hcnj.us/blog/2025/07/31/hudson-county-executive-craig-guy-statement-on-possible-bus-rapid-transit-route-on-jfk-boulevard/' },
  { date: '9/7/24', title: 'JFK Vision Zero Demonstration Project', href: 'https://youtu.be/vGKitCDk3wI' },
  { date: '6/29/23', title: 'Hudson County officials host Jersey City meeting on transportation and street safety', href: 'https://hudsoncountyview.com/hudson-county-officials-host-jersey-city-meeting-on-transportation-and-street-safety/' },
  { date: '6/28/23', title: 'Hudson County Complete Streets Hosts Community Meeting JFK and Journal Square', href: '/events/jfk-jsq-meeting' },
  { date: '3/13/23', title: 'Hudson County Complete Streets Hosts Community Meeting JFK and Lincoln Park', href: '/events/03-13-23-jfk' },
]

export default function FixJfkBlvd() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Campaigns' }, { label: 'Better Buses', path: '/better-buses' }]} title="#FixJFKBlvd">
        <p className="lede">
          Known as the Boulevard of Death, JFK Boulevard is a county road that is a hazard to all road users. It is
          impossible to cross with its wide lanes that encourages speeding, there are dangerous left turns and the bus
          service running along it leaves much to be desired.
        </p>
        <Link to="/fixjfkblvd/action" className="pill">Sign the petition</Link>
      </PageHeader>

      <section className="container section">
        <Figure
          src="/images/fixjfkblvd/bus-lanes-cycle-track.jpg"
          alt="Cross-section of JFK Boulevard with bus lanes and a protected cycle track"
          large
        />
        <div>
          <Figure
            src="/images/fixjfkblvd/demo-project.jpg"
            alt="Aerial view of a demonstration safety project on JFK Boulevard near Manhattan Avenue"
            large
          />
          <p className={css.source}>
            Source: <a href="https://www.njtpa.org/Newsroom/NJTPA-News/NJPTA-Update-Blog/2025/August-2025/Hudson-County-Adds-Municipal-Partners-to-Eliminate.aspx" target="_blank" rel="noreferrer">NJTPA</a>
          </p>
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">The Hudson County Busway</h2>
        <div className="prose">
          <p>
            A <a href="/docs/studies/hudson-county-brt-2013.pdf" target="_blank" rel="noreferrer">2011 study of Bus Rapid
            Transit (BRT) between Journal Square and Bayonne was conducted</a>.
          </p>
          <p>
            It has been more than a decade since the report was finalized and yet there hasn’t been any traction among
            Hudson County to move this project along. We are here to revive this project and make sure a Busway from
            North Bergen to Bayonne gets done.
          </p>
          <p>
            Buses are 10X safer per passenger mile than single occupancy automobiles and we know from dedicated bus lanes
            around the world including the Lincoln Tunnel, bus lanes can transport 10X the number of people as a single
            car lane. Cities from Boston to NYC to London have moved quickly to dedicated bus lanes that can move more
            people more quickly without waiting for long studies, large investments, or drastic reconfiguration of the
            street. Just these dedicated bus lanes have sped up buses by up to 50% and there are additional opportunities
            to speed up buses with bus bulbs, signal priority, and off-vehicle fare payment. Implementation of fast,
            reliable bus service will pave the way for even more effective and efficient transit investments.
          </p>
          <p>
            Here are real world examples and diagrams of an Offset Transit Lane. <a href={NACTO} target="_blank" rel="noreferrer">Source provided by NACTO</a>.
          </p>
        </div>
        <div className={css.pair}>
          <Figure src="/images/fixjfkblvd/offset-lane-1.jpg" alt="NACTO diagram of an offset transit lane, in perspective" />
          <Figure src="/images/fixjfkblvd/offset-lane-2.jpg" alt="NACTO plan-view diagram of an offset transit lane at an intersection" />
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Bicycle and multi-modal facilities</h2>
        <p className="prose">
          Bike lanes have proven to traffic calm high speed roads and provide alternative transportation for people doing
          short trips. This helps the overall congestion problems by removing solo car trips to other modes.
        </p>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Re-zoning</h2>
        <p className="prose">
          JFK Boulevard has a hostile and unfriendly feeling due to a lack of commercial and retail activity. The road is
          zoned to discourage neighborhood type retail (cafes, small groceries and restaurants) that would make pedestrian
          and bike trips much more friendly. Re-zoning this area would go a long way towards building a better connected
          Hudson County.
        </p>
        <Figure src="/images/fixjfkblvd/jfk-blvd.jpg" alt="JFK Boulevard, a wide road lined with parking lots and few storefronts" large />
      </section>

      <CampaignCallout
        eyebrow="TAKE ACTION!"
        title="SIGN OUR PETITION"
        text="Take 1 minute to sign our petition! We need to #FixJFKBlvd."
        actions={<Link to="/fixjfkblvd/action" className="pill light">Sign Petition</Link>}
      />

      <section className="container section">
        <h2 className="display display-56 green">Background</h2>
        <div className={css.background}>
          <a href={NACTO} target="_blank" rel="noreferrer" className={css.backgroundImage}>
            <Figure src="/images/fixjfkblvd/sftma.jpg" alt="Red-painted bus lanes on a city street" />
          </a>
          <div className="prose">
            <p>
              In the past, safety improvements such as pedestrian overpasses, hardened medians or high-friction paving have
              been deployed along the roadway, yet the dangerous conditions for speeding have remained.
            </p>
            <p>There is a very low number of commercial spaces and retail that discourage pedestrian activity and remains a walk-able desert.</p>
            <p>The capacity of the roadway is underutilized, which can be rectified by providing better bus service and bicycle facilities.</p>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="display display-56 green">Further reading</h2>
        <RowList ruled>
          {coverage.map(c => (
            <Row key={c.href} head={<div className={css.date}>{c.date}</div>}>
              {c.href.startsWith('/')
                ? <Link to={c.href}>{c.title}</Link>
                : <a href={c.href} target="_blank" rel="noreferrer">{c.title} ↗</a>}
            </Row>
          ))}
        </RowList>
      </section>
    </div>
  )
}
