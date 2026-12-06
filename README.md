# hudcostreets.org

![](public/og.jpg)

Website for [Hudson County Complete Streets][hccs]: a React port of the HCCS site redesign (made in Claude Design), served by a Cloudflare Worker with static assets.

The site is built to be edited with make-it-so: members propose changes in plain language, an agent edits this repo on a branch, a preview deploys, and an approver merges. Pages are TSX files with their text inline, so the agent (or anyone) edits copy where it's displayed.

## Repos

- [`hudcostreets/www-dev`][www-dev] (private): where work happens. Every branch builds a preview (Worker `hccs-www-preview`).
- [`hudcostreets/www`][www] (public): what's live. Production (Worker `hccs-www`) builds from its `main`; going live is a fast-forward push of `www-dev`'s `main` here.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4454
pnpm build      # → dist/: client assets with every page prerendered (scripts/prerender.mjs), plus the Worker
```

## Layout

| Path | What |
|---|---|
| `pages/` | One file per page (plus a `.module.scss` where it has its own styles) |
| `components/` | Shared pieces (header, footer, page header, steps, stats, callouts, FAQ lists, card grids, sliders, …); `site.ts` lists every page and the menus |
| `styles/global.scss` | Colors, fonts, type scale, buttons |
| `public/images/`, `public/docs/` | Photos, logos, PDFs |
| `public/maps/` | Standalone d3 maps, shown in iframes |
| `public/_redirects` | Old hudcostreets.org URLs → new pages |
| `src/` | App entry, route table, and the build-time renderer |
| `scripts/prerender.mjs` | Writes each page's HTML into the build |
| `worker/` | Worker entry (static assets today) |

## Status

All 29 pages in the design are ported, each prerendered with its own title and description. Not deployed yet; `hudcostreets.org` stays on Squarespace until cutover.

Content still to fill in:
- Lorem ipsum from the design on 7 Vision Zero project pages: Bike Network, Braddock Park, Paterson Plank Road, both JFK Blvd pages, Route 139, Willow Avenue.
- Better Light Rail's Bayfront card stops mid-sentence ("…making it possible for this mixed"), as in the design.
- Better Buses has no petition yet; the design's form was a placeholder. Once there's an Action Network letter, it's `<CampaignCallout wide …><ActionNetworkLetter slug=… /></CampaignCallout>`.
- The home page's "Next up" event (Festa Italiana, Nov 1) is fixed text from the design.
- Typos kept from the design: "Passiac", "safetly", "Vorhees", "was mean to", "in our efforts to improving safety", "3 resolution of support".
- Left out, as the design marks them as placeholders: older newsletter issues, a donation-form embed, sponsor logos and tiers, screenshots on the Data page.
- Contact, Leadership, Our Story, Sitemap and Vision have no lede, so they use the site-wide description.

Before cutover, links into the current Squarespace site need homes:
- Pages with no counterpart here: Press room (`/media`), Financials, Careers, Privacy, Library, the 2026 transit forum and State of the Streets event pages, the PATH press release, and the `/panynj/action`, `/panynj/volunteer` and `/viaduct/action` forms. (`public/_redirects` currently sends `/panynj/*` and `/viaduct/*` to the new campaign pages.)
- Of the 267 URLs in the live sitemap, 245 have no page or redirect here yet: 216 event pages (`/events/*`), 11 news posts (`/news/*`) and 18 other pages (those above, plus `/events`, `/news`, `/advocacy`, `/get-involved`, `/education` and its 2 presentations, `/bike-shops`, `/citi-bike-data`, `/fixjfkblvd`, `/fixjfkblvd/action`, `/2023-hc-candidate-forum`).
- 11 more files Squarespace hosts under `/s/` (33 MB: event flyers, IRS 990-N filings, two resolutions, the 2026 State of the Streets and transit-forum decks, a 2013 BRT study), linked from those pages. A Better PATH's letters are already copied, with redirects from their old URLs.

[hccs]: https://hudcostreets.org
[www-dev]: https://github.com/hudcostreets/www-dev
[www]: https://github.com/hudcostreets/www
