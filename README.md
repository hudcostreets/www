# hudcostreets.org

![](public/og.jpg)

Website for [Hudson County Complete Streets][hccs]: a React port of the HCCS site redesign (made in Claude Design), served by a Cloudflare Worker with static assets.

The site is built to be edited with make-it-so: members propose changes in plain language, an agent edits this repo on a branch, a preview deploys, and an approver merges. Pages are TSX files with their text inline, so the agent (or anyone) edits copy where it's displayed.

## Repos

- [`hudcostreets/www-dev`][www-dev] (private): where work happens. Every branch builds a preview (Worker `hccs-www-preview`) at `https://<branch>-hccs-www-preview.hccs-ctbk.workers.dev`, linked from the commit's `preview` status.
- [`hudcostreets/www`][www] (public): what's live. Production (Worker `hccs-www`, at [new.hccs.dev] until cutover) deploys from its `main`; going live is a fast-forward push of `www-dev`'s `main` here.

## Develop

```bash
pnpm install
pnpm dev        # http://localhost:4454
pnpm build      # → dist/: client assets with every page prerendered (scripts/prerender.mjs), plus the Worker
pnpm test       # vitest
```

## Deploys

GitHub Actions builds and deploys in separate jobs. The build runs page code (the prerender imports every page), and pages can be written by make-it-so's agent, so build jobs hold no credentials. Deploy jobs check the build's Worker config against `wrangler.jsonc` (`scripts/check-deploy.mjs`: name, routes, bindings) and restore `public/_headers` and `public/_redirects` before uploading.

| Workflow | Runs in | Does |
|---|---|---|
| `preview-build.yml` | `www-dev`, every branch | Tests and builds with `CLOUDFLARE_ENV=preview`; no secrets |
| `preview-deploy.yml` | `www-dev`, always as defined on `main` | Uploads a `hccs-www-preview` version aliased by branch. Repository secret `CLOUDFLARE_API_TOKEN` |
| `deploy.yml` | `www`, `main` | Builds, then uploads and deploys a `hccs-www` version. `production` environment secret `CLOUDFLARE_API_TOKEN` |

- Each token can deploy only its own Worker (Cloudflare's per-Worker Editor role).
- CI deploys don't change routes or custom domains (`wrangler versions upload` + `versions deploy`). Change those by hand with `wrangler triggers deploy`, using a token with Workers Routes edit on the zone.
- `www-dev` is a private repo on GitHub's free plan, which has no environments for private repos, so its token is a repository secret. Any workflow on any branch could read it; only developers can add workflows (make-it-so refuses `.github/`).
- By hand: `pnpm build && pnpm exec wrangler deploy` (production), or `CLOUDFLARE_ENV=preview pnpm build` then `pnpm exec wrangler versions upload --config dist/hccs_www/wrangler.json --preview-alias <name>`.

## Layout

| Path | What |
|---|---|
| `pages/` | One file per page (plus a `.module.scss` where it has its own styles) |
| `content/events/`, `content/news/` | One Markdown file per event and news post (YAML front matter, then the body). Rendered to HTML at build time (`scripts/vite-content.ts`), with raw HTML escaped |
| `components/` | Shared pieces (header, footer, page header, steps, stats, callouts, FAQ lists, card grids, sliders, …); `site.ts` lists every page and the menus |
| `styles/global.scss` | Colors, fonts, type scale, buttons |
| `public/images/`, `public/docs/` | Photos, logos, PDFs |
| `public/maps/` | Standalone d3 maps, shown in iframes |
| `public/_redirects` | Old hudcostreets.org URLs → new pages |
| `src/` | App entry, route table, and the build-time renderer |
| `scripts/prerender.mjs` | Writes each page's HTML into the build |
| `scripts/check-deploy.mjs` | Checks a build's generated Worker config before CI deploys it |
| `scripts/import-squarespace.py` | Imports events and news from the Squarespace site into `content/` and `public/images/`; re-runnable until cutover (byte-identical output) |
| `originals/` | Unserved originals, tracked with [DVX] (`*.dvc` in Git; the bytes go to the R2 bucket `hccs-media`, which doesn't exist yet, so for now they're only in a local DVX cache): Jack's design export, and everything taken from Squarespace (PDFs, full-size images, `manifest.json` of source URLs) |
| `worker/` | Worker entry (static assets today) |

## Status

A drop-in replacement for the Squarespace site: every URL in its sitemap (267) has a page here at the same path, or (for the 11 the redesign renamed, like `/hblr`) a redirect; so do its 22 hosted PDFs (`/s/*.pdf`). Besides the redesign's 29 pages, that's 216 events, 9 news posts and 21 other pages, 277 prerendered pages in all. Live at [new.hccs.dev], which `public/_headers` keeps out of search results; `hudcostreets.org` stays on Squarespace until cutover.

Content still to fill in:
- Lorem ipsum from the design on 7 Vision Zero project pages: Bike Network, Braddock Park, Paterson Plank Road, both JFK Blvd pages, Route 139, Willow Avenue.
- Better Light Rail's Bayfront card stops mid-sentence ("…making it possible for this mixed"), as in the design.
- Better Buses has no petition yet; the design's form was a placeholder. Once there's an Action Network letter, it's `<CampaignCallout wide …><ActionNetworkLetter slug=… /></CampaignCallout>`.
- The home page's "Next up" event (Festa Italiana, Nov 1) is fixed text from the design; Festa Italiana's own description (from Squarespace) says Sunday, October 11.
- Typos kept from the design: "Passiac", "safetly", "Vorhees", "was mean to", "in our efforts to improving safety", "3 resolution of support".
- Left out, as the design marks them as placeholders: older newsletter issues, a donation-form embed, sponsor logos and tiers, screenshots on the Data page.
- Contact, Leadership, Our Story, Sitemap and Vision have no lede, so they use the site-wide description.
- Most pages carried over from Squarespace are in the header menus. Three overlap the redesign and are only in the sitemap until merged: `/advocacy` (the campaigns), `/fixjfkblvd` (Better Buses) and `/get-involved` (Membership). `/citi-bike-data` mostly points at ctbk.dev.

Before cutover:
- Until the events and news are edited here, re-run `scripts/import-squarespace.py` to pick up anything new on Squarespace.
- The five Action Network widgets (letters and petitions) render their forms on new.hccs.dev (checked 2026-12-08, no CAPTCHA). Submitting one is untested, since a test would sign or send for real; try one with a real signer before cutover.

[DVX]: https://github.com/runsascoded/dvx
[hccs]: https://hudcostreets.org
[new.hccs.dev]: https://new.hccs.dev
[www-dev]: https://github.com/hudcostreets/www-dev
[www]: https://github.com/hudcostreets/www
