import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import content from './scripts/vite-content.ts'

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    content(),
    cloudflare({
      // Built sites serve prerendered pages and a real 404 (`wrangler.jsonc`). The dev server prerenders nothing, so it
      // falls back to the app shell and lets the router render each page.
      config: config => {
        if (command === 'serve' && config.assets) config.assets.not_found_handling = 'single-page-application'
      },
    }),
  ],
  build: {
    // One stylesheet for the whole site, linked from every prerendered page, so a page is styled before its code loads.
    cssCodeSplit: false,
  },
  server: {
    port: 4454,
    strictPort: true,
    host: true,
    allowedHosts: true, // trusted-tailnet dev server, reached by bare MagicDNS name
    watch: { ignored: ['**/tmp/**'] },
  },
  preview: {
    port: 4455,
  },
}))
