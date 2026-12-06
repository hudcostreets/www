/**
 * Worker entry. Today everything is static: requests go straight to the built assets (`dist/client`), with the SPA
 * fallback from `wrangler.jsonc`. Dynamic routes (per-page OG tags, forms) go here as they're added.
 */
interface Env {
  ASSETS: Fetcher
}

export default {
  async fetch(request, env): Promise<Response> {
    return env.ASSETS.fetch(request)
  },
} satisfies ExportedHandler<Env>
