import ImageCards, { type ImageCard } from '../components/ImageCards'
import PageHeader from '../components/PageHeader'

const ways: ImageCard[] = [
  {
    title: 'Join the HCCS Slack workspace',
    text: 'We coordinate and communicate in our dedicated Slack Workspace. Request an invite by submitting the form.',
    image: '/images/get-involved/slack.jpg',
    alt: 'The Slack logo',
    link: { href: 'https://docs.google.com/forms/d/e/1FAIpQLSdPDicmcNa0fpxd-tTJGeF0-CPlLwQMd8y8KacD4FPAR9pWYw/viewform', label: 'Join' },
  },
  {
    title: 'Make a donation',
    text: 'Consider a tax-deductible donation to purchase bike repair parts, bike lights, or other supplies and services to keep us running!',
    image: '/images/get-involved/donate.jpg',
    alt: 'A seedling growing from a jar of coins',
    link: { href: '/donate', label: 'Donate' },
  },
  {
    title: 'Subscribe to the newsletter',
    text: 'Our newsletter brings you the latest calls to actions and upcoming events straight to your inbox.',
    image: '/images/get-involved/newsletter.jpg',
    alt: 'A mailbox by a country road',
    link: { href: '/newsletter', label: 'Subscribe' },
  },
]

export default function GetInvolved() {
  return (
    <div className="page">
      <PageHeader crumbs={[{ label: 'Get Involved' }]} title="Help create a safe and sustainable future">
        <p className="lede">Three ways to join in: talk with us on Slack, chip in, and get our calls to action by email.</p>
      </PageHeader>
      <section className="container section">
        <ImageCards items={ways} />
      </section>
    </div>
  )
}
