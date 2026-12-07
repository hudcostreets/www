import { Link } from 'react-router'
import EmbedFrame from '../components/EmbedFrame'
import Figure from '../components/Figure'
import PageHeader from '../components/PageHeader'

export default function BikeShops() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Find a bike shop!">
        <p className="lede">Bike shops across Hudson County. Shop missing? Please use the <Link to="/contact">contact form and let us know</Link>.</p>
      </PageHeader>
      <section className="container section">
        <EmbedFrame
          src="https://www.google.com/maps/d/embed?mid=1F_xeWE6h6QVOLQn4E_moH3DN2-l4CsQ&ehbc=2E312F"
          title="Map of bike shops in Hudson County"
          height="clamp(480px, 60vw, 720px)"
        />
        <Figure src="/images/bike-shops/bike-shop-sign.jpg" alt="A bike shop storefront with a vertical BIKES sign" large />
      </section>
    </div>
  )
}
