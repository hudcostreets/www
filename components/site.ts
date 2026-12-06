/**
 * Site map: every page's path and label, grouped as in the header menus. The header, footer, router and `/sitemap`
 * page all read this, so adding a page here is what makes it reachable.
 */

export interface PageLink {
  path: string
  label: string
}

export interface NavGroup {
  label: string
  /** Where the group's own header link goes. */
  path: string
  pages: PageLink[]
}

export const campaigns: PageLink[] = [
  { path: '/better-light-rail', label: 'Better Light Rail' },
  { path: '/a-better-path', label: 'A Better PATH' },
  { path: '/better-buses', label: 'Better Buses' },
  { path: '/vision-zero', label: 'Vision Zero' },
]

/** Vision Zero corridor projects, each a page under `/vision-zero/`. */
export const visionZeroProjects: PageLink[] = [
  { path: '/vision-zero/boulevard-east', label: 'Boulevard East' },
  { path: '/vision-zero/14th-st-viaduct', label: '14th St. Viaduct' },
  { path: '/vision-zero/paterson-plank-road', label: 'Paterson Plank Road' },
  { path: '/vision-zero/jfk-blvd-pavonia', label: 'JFK Blvd: Pavonia to St. Paul’s' },
  { path: '/vision-zero/jfk-blvd-route-139', label: 'JFK Blvd: Route 139 to Secaucus Rd' },
  { path: '/vision-zero/willow-avenue', label: 'Hoboken: Willow Avenue' },
  { path: '/vision-zero/braddock-park', label: 'Blvd East: Braddock Park' },
  { path: '/vision-zero/clay-bridge-st-bridges', label: 'Clay & Bridge St. Bridges' },
  { path: '/vision-zero/bike-network', label: 'Hudson County Bike Network' },
  { path: '/vision-zero/route-139', label: 'Fix Route 139' },
]

export const nav: NavGroup[] = [
  { label: 'Campaigns', path: '/better-light-rail', pages: campaigns },
  { label: 'Coalitions', path: '/coalitions', pages: [
    { path: '/coalitions', label: 'Coalitions' },
    { path: '/partners', label: 'Partners' },
  ] },
  { label: 'Impact', path: '/impact', pages: [] },
  { label: 'Data', path: '/data', pages: [] },
  { label: 'Get Involved', path: '/membership', pages: [
    { path: '/calendar', label: 'Calendar' },
    { path: '/membership', label: 'Membership' },
    { path: '/newsletter', label: 'Newsletter' },
    { path: '/sponsorship', label: 'Sponsorship' },
  ] },
  { label: 'About', path: '/our-story', pages: [
    { path: '/our-story', label: 'Our Story' },
    { path: '/vision', label: 'Vision' },
    { path: '/leadership', label: 'Leadership' },
    { path: '/contact', label: 'Contact' },
  ] },
]

export const donate: PageLink = { path: '/donate', label: 'Donate' }

export const siteName = 'Hudson County Complete Streets'

/** Pages reachable outside the header menus. */
const otherPages: PageLink[] = [
  donate,
  { path: '/impact', label: 'Impact & Events' },
  { path: '/data', label: 'Data' },
  { path: '/sitemap', label: 'Sitemap' },
]

const labels = new Map(
  [...nav.flatMap(g => g.pages), ...campaigns, ...visionZeroProjects, ...otherPages].map(p => [p.path, p.label]),
)

/**
 * Browser-tab title for a path: the site name for home, "<page> · Hudson County Complete Streets" for a page listed
 * here, and "Page not found · …" for anything else.
 */
export function titleFor(path: string): string {
  const p = path.replace(/\/$/, '') || '/'
  if (p === '/') return siteName
  return `${labels.get(p) ?? 'Page not found'} · ${siteName}`
}
