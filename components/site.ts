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
  { label: 'Impact', path: '/impact', pages: [
    { path: '/impact', label: 'Impact' },
    { path: '/2026-transit-forum', label: '2026 North Jersey Transit Forum' },
    { path: '/2023-hc-candidate-forum', label: '2023 Candidate Forum' },
  ] },
  { label: 'Data', path: '/data', pages: [
    { path: '/data', label: 'Data' },
    { path: '/citi-bike-data', label: 'Citi Bike Data' },
    { path: '/library', label: 'Library' },
  ] },
  { label: 'Get Involved', path: '/membership', pages: [
    { path: '/calendar', label: 'Calendar' },
    { path: '/events', label: 'Events' },
    { path: '/membership', label: 'Membership' },
    { path: '/newsletter', label: 'Newsletter' },
    { path: '/sponsorship', label: 'Sponsorship' },
    { path: '/education', label: 'Education' },
    { path: '/bike-shops', label: 'Bike Shops' },
  ] },
  { label: 'About', path: '/our-story', pages: [
    { path: '/our-story', label: 'Our Story' },
    { path: '/vision', label: 'Vision' },
    { path: '/leadership', label: 'Leadership' },
    { path: '/news', label: 'News' },
    { path: '/media', label: 'Press Room' },
    { path: '/financials', label: 'Financials' },
    { path: '/careers', label: 'Careers' },
    { path: '/contact', label: 'Contact' },
  ] },
]

export const donate: PageLink = { path: '/donate', label: 'Donate' }

export const siteName = 'Hudson County Complete Streets'

/** Pages outside the header menus, and tab titles that differ from a page's menu label (later entries win). */
const otherPages: PageLink[] = [
  donate,
  { path: '/impact', label: 'Impact & Events' },
  { path: '/sitemap', label: 'Sitemap' },
]

/**
 * Pages carried over from the Squarespace site that aren't in the header menus, keyed by the menu each belongs under.
 * `/sitemap` lists them in that menu's column. The first three overlap the redesign's pages (`/advocacy` the
 * campaigns, `/fixjfkblvd` Better Buses, `/get-involved` Membership), so they stay out of the menus until merged.
 */
export const unlisted: Record<string, PageLink[]> = {
  'Campaigns': [
    { path: '/advocacy', label: 'Advocacy' },
    { path: '/fixjfkblvd', label: '#FixJFKBlvd' },
  ],
  'Get Involved': [
    { path: '/get-involved', label: 'Get Involved' },
  ],
  'About': [
    { path: '/privacy', label: 'Privacy Policy' },
  ],
}

/** Petition, letter, volunteer and slide pages, linked from their parent pages (and from flyers and QR codes). */
const subPages: PageLink[] = [
  { path: '/fixjfkblvd/action', label: '#FixJFKBlvd: Take Action' },
  { path: '/hblr/action', label: 'Better Light Rail: Take Action' },
  { path: '/hblr/volunteer', label: 'Better Light Rail: Volunteer' },
  { path: '/panynj/action', label: 'A Better PATH: Take Action' },
  { path: '/panynj/volunteer', label: 'A Better PATH: Volunteer' },
  { path: '/viaduct/action', label: '14th St. Viaduct: Take Action' },
  { path: '/education/cs-presentation', label: 'What Are Complete Streets?' },
  { path: '/education/bike-network-presentation', label: 'Benefits of a Cycling Network' },
]

const labels = new Map(
  [
    ...nav.flatMap(g => g.pages), ...campaigns, ...visionZeroProjects, ...otherPages,
    ...Object.values(unlisted).flat(), ...subPages,
  ].map(p => [p.path, p.label]),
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

/** Route `handle` for a page whose title and description come from its loader's data (an event, a news post). */
export interface PageHandle<Data = unknown> {
  title?: (data: Data) => string | undefined
  description?: (data: Data) => string | undefined
}

/** `titleFor`, or the page's own title when its route `handle` provides one. */
export function documentTitle(path: string, handle?: unknown, data?: unknown): string {
  const own = (handle as PageHandle | undefined)?.title?.(data)
  return own ? `${own} · ${siteName}` : titleFor(path)
}
