import ActionNetworkLetter from '../../components/ActionNetworkLetter'
import PageHeader from '../../components/PageHeader'
import { visionZeroCrumbs } from '../vision-zero/crumbs'

export default function ViaductAction() {
  return (
    <div className="page">
      <PageHeader crumbs={[...visionZeroCrumbs, { label: '14th St. Viaduct', path: '/vision-zero/14th-st-viaduct' }]} title="Take action">
        <p className="lede">Sign the petition to make the 14th St. Viaduct’s protective barrier permanent.</p>
      </PageHeader>
      <section className="container section">
        <ActionNetworkLetter kind="petition" slug="make-the-14th-st-viaduct-barrier-permanent" />
      </section>
    </div>
  )
}
