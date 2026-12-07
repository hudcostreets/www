import { Link } from 'react-router'
import EmbedFrame from '../components/EmbedFrame'
import Figure from '../components/Figure'
import PageHeader from '../components/PageHeader'
import css from './2023-hc-candidate-forum.module.scss'

export default function CandidateForum2023() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Impact & Events', path: '/impact' }]} title="The 2023 Hudson County Primary Candidate Forum">
        <p className="lede">
          With the Primary Elections just a month away, Hudson County Complete Streets and SafeStreets JC hosted a public
          forum where the candidates running for the June elections answered critical questions about Hudson County
          transportation and infrastructure issues.
        </p>
      </PageHeader>
      <section className="container section">
        <EmbedFrame src="https://www.youtube.com/embed/99KK_WBS6wQ" title="2023 Hudson County Primary Candidate Forum (video)" ratio="16 / 9" />
        <p className={css.note}>
          The livestream is also on Facebook: <a href="https://www.facebook.com/events/905350510549442/" target="_blank" rel="noreferrer">facebook.com/events/905350510549442</a>.
        </p>
      </section>
      <section className={`container section ${css.split}`}>
        <div className="prose">
          <p>The four main topics:</p>
          <ul>
            <li><Link to="/vision-zero">Vision Zero and Preventing Traffic Fatalities</Link></li>
            <li><Link to="/fixjfkblvd">Expanding Mass Transportation and Creating a Hudson Busway</Link></li>
            <li><Link to="/vision-zero/14th-st-viaduct">Active Transportation and Protected Bike Lane Infrastructure</Link></li>
            <li><a href="https://turnpiketrap.org" target="_blank" rel="noreferrer">Ending the #TurnpikeTrap, the $10.7B Widening of the Turnpike Extension</a></li>
          </ul>
        </div>
        <Figure src="/images/2023-hc-candidate-forum/flyer.jpg" alt="Flyer: Hudson County Candidate Forum on safety, mobility and climate, Monday May 15, 6–8pm, Five Corners Library, Jersey City" />
      </section>
    </div>
  )
}
