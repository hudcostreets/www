import { Link } from 'react-router'
import css from './Footer.module.scss'

interface FooterLink {
  label: string
  /** Site path, or a full URL for pages that only exist on the current hudcostreets.org. */
  to: string
}

// Press room, Financials, Careers and Privacy aren't in the redesign yet; they link to the live site until ported.
const columns: { title: string, links: FooterLink[] }[] = [
  { title: 'For press & officials', links: [
    { label: 'Press room', to: 'https://hudcostreets.org/media' },
    { label: 'Leadership', to: '/leadership' },
    { label: 'Financials & 990s', to: 'https://hudcostreets.org/financials' },
    { label: 'Contact', to: '/contact' },
  ] },
  { title: 'Organization', links: [
    { label: 'Our story', to: '/our-story' },
    { label: 'Careers', to: 'https://hudcostreets.org/careers' },
    { label: 'Sponsorship', to: '/sponsorship' },
    { label: 'Privacy', to: 'https://hudcostreets.org/privacy' },
  ] },
]

const social: FooterLink[][] = [
  [
    { label: 'Instagram', to: 'https://www.instagram.com/hudcostreets' },
    { label: 'Bluesky', to: 'https://bsky.app/profile/hudcostreets.org' },
  ],
  [
    { label: 'Facebook', to: 'https://www.facebook.com/hudcostreets' },
    { label: 'LinkedIn', to: 'https://www.linkedin.com/company/hudcostreets/' },
  ],
  [
    { label: 'YouTube', to: 'https://youtube.com/@hudcostreets' },
    { label: 'TikTok', to: 'https://tiktok.com/@hudcostreets' },
  ],
]

function FooterAnchor({ label, to }: FooterLink) {
  return to.startsWith('/')
    ? <Link to={to}>{label}</Link>
    : <a href={to} target="_blank" rel="noreferrer">{label}</a>
}

export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.grid}>
        <div className={css.cta}>
          <div className="display display-44">Help create a safe and sustainable future.</div>
          <div className={css.buttons}>
            <Link to="/donate" className="pill light">Donate</Link>
            <Link to="/membership" className="pill outline">Become a member</Link>
          </div>
        </div>
        {columns.map(col => (
          <div key={col.title} className={css.column}>
            <div className={css.title}>{col.title}</div>
            {col.links.map(link => <FooterAnchor key={link.label} {...link} />)}
          </div>
        ))}
        <div className={css.column}>
          <div className={css.title}>Follow</div>
          {social.map((pair, i) => (
            <span key={i}>
              <FooterAnchor {...pair[0]} /> · <FooterAnchor {...pair[1]} />
            </span>
          ))}
        </div>
      </div>
    </footer>
  )
}
