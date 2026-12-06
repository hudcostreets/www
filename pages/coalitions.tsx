import PageHeader from '../components/PageHeader'
import { Row, RowList, RowTitle } from '../components/RowList'
import css from './coalitions.module.scss'

interface Coalition {
  name: string
  href?: string
  logo: string
  alt: string
  text: string
}

const coalitions: Coalition[] = [
  {
    name: 'Turnpike Trap',
    href: 'https://turnpiketrap.org',
    logo: '/images/coalition-turnpike-trap.png',
    alt: 'Turnpike Trap logo',
    text: 'Statewide coalition that helped stop the $10.7 billion I-78 widening.',
  },
  {
    name: 'Fair Fares NJ',
    href: 'https://fairfaresnj.org',
    logo: '/images/coalition-fair-fares.png',
    alt: 'Fair Fares NJ logo',
    text: 'Coalition for affordable transit fares.',
  },
  {
    name: 'Build Gateway NOW',
    href: 'https://rpa.org/work/campaigns/build-gateway',
    logo: '/images/coalition-build-gateway.jpg',
    alt: 'Build Gateway Now! logo',
    text: 'Regional campaign to build the Gateway tunnel.',
  },
  {
    name: 'Hudson County Vision Zero Task Force',
    logo: '/images/coalition-hcvz.png',
    alt: 'Hudson County Vision Zero logo',
    text: 'County task force launched in August 2023, which includes members of Hudson County Complete Streets.',
  },
  {
    name: 'NJ Ebike Coalition',
    href: 'https://njebikecoalition.org',
    logo: '/images/coalition-nj-ebike.jpg',
    alt: 'NJ Ebike Coalition logo: S-4830 NJ',
    text: 'Statewide coalition for safe, legal, and accessible e-bike use.',
  },
]

export default function Coalitions() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Coalitions' }]} current="" title="Coalitions">
        <p className="lede">These are the regional and statewide coalitions we're a member of.</p>
      </PageHeader>
      <section className={`container ${css.list}`}>
        <RowList>
          {coalitions.map(c => (
            <Row
              key={c.name}
              head={<>
                <img src={c.logo} alt={c.alt} className={css.logo} loading="lazy" />
                <RowTitle href={c.href}>{c.name}</RowTitle>
              </>}
            >
              {c.text}
            </Row>
          ))}
        </RowList>
      </section>
    </div>
  )
}
