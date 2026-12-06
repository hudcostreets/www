import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), cloudflare()],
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
})
