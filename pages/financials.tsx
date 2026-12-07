import PageHeader from '../components/PageHeader'
import { Row, RowList } from '../components/RowList'
import css from './financials.module.scss'

const CANDID = 'https://app.candid.org/profile/14026980/'

/** IRS filings, newest first; PDFs live in `public/docs/financials/`. */
const reports = [
  { year: 2024, href: '/docs/financials/irs-990-n-2024.pdf' },
  { year: 2023, href: '/docs/financials/irs-990-n-2023.pdf' },
  { year: 2022, href: '/docs/financials/irs-990-n-2022.pdf' },
]

export default function Financials() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'About' }]} title="Financials">
        <p className="lede">
          Bike Hudson County (DBA Hudson County Complete Streets) is a registered 501(c)(3) non-profit organization and
          charity.
        </p>
      </PageHeader>
      <section className={`container section ${css.facts}`}>
        <div className="prose">
          <p><strong>Federal EIN:</strong> 88-0571052</p>
          <p>
            Find us on <a href={CANDID} target="_blank" rel="noreferrer">Candid</a> or the <a href="https://charportal.dca.njoag.gov/Charity-Registration/CHR-Public-Search-Page/" target="_blank" rel="noreferrer">New
            Jersey Charity Public Database</a>.
          </p>
        </div>
        <a href={CANDID} target="_blank" rel="noreferrer" className={css.seal}>
          <img src="https://widgets.guidestar.org/prod/v1/pdp/transparency-seal/14026980/svg" alt="Candid transparency seal" width={120} height={120} loading="lazy" />
        </a>
      </section>
      <section className="container section">
        <h2 className="display display-56 green">Financial reports</h2>
        <RowList ruled>
          {reports.map(r => (
            <Row key={r.year} head={<div className={css.year}>{r.year} financial report</div>}>
              <a href={r.href} target="_blank" rel="noreferrer">IRS Form 990-N (PDF)</a>
            </Row>
          ))}
        </RowList>
      </section>
    </div>
  )
}
