# hudcostreets.org

Website for [Hudson County Complete Streets][hccs]: a React port of the HCCS site redesign (made in Claude Design), served by a Cloudflare Worker with static assets.

The site is built to be edited with make-it-so: members propose changes in plain language, an agent edits this repo on a branch, a preview deploys, and an approver merges. Pages are TSX files with their text inline, so the agent (or anyone) edits copy where it's displayed.

## Repos

- [`hudcostreets/www-dev`][www-dev] (private): where work happens. Every branch builds a preview (Worker `hccs-www-preview`).
- [`hudcostreets/www`][www] (public): what's live. Production (Worker `hccs-www`) builds from its `main`; going live is a fast-forward push of `www-dev`'s `main` here.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4454
pnpm build      # → dist/ (client assets + Worker)
```

## Layout

| Path | What |
|---|---|
| `pages/` | One file per page (plus a `.module.scss` where it has its own styles) |
| `components/` | Shared pieces: header, footer, accordion, carousel, signup box; `site.ts` lists every page and the menus |
| `styles/global.scss` | Colors, fonts, type scale, buttons |
| `public/images/`, `public/docs/` | Photos, logos, PDFs |
| `public/_redirects` | Old hudcostreets.org URLs → new pages |
| `src/` | App entry and the route table |
| `worker/` | Worker entry (static assets today) |

## Status

Ported: home. The other 28 pages from the design are next.

Known gaps:
- The design leaves some text as lorem ipsum on 7 Vision Zero project pages (Bike Network, Braddock Park, Paterson Plank Road, JFK Blvd ×2, Route 139, Willow Avenue); those pages keep it until HCCS fills them in.
- The home page's "Next up" event (Festa Italiana, Nov 1) is fixed text from the design.
- Footer links to Press room, Financials, Careers and Privacy go to the current site; those pages aren't in the redesign.
- Pages render client-side only; prerendered HTML (for search engines and link previews) is still to do.
- Not deployed yet; `hudcostreets.org` stays on Squarespace until cutover.

[hccs]: https://hudcostreets.org
[www-dev]: https://github.com/hudcostreets/www-dev
[www]: https://github.com/hudcostreets/www
