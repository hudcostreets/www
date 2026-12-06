/**
 * Worker entry. Today everything is static: requests go straight to the built assets (`dist/client`): pages
 * prerendered by `scripts/prerender.mjs`, and its `404.html` for unknown paths. Dynamic routes (forms, APIs) go here
 * as they're added.
 */
interface Env {
  ASSETS: Fetcher
}

export default {
  async fetch(request, env): Promise<Response> {
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
