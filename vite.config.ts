import { cloudflare } from '@cloudflare/vite-plugin'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), cloudflare()],
  server: {
    port: 4454,
    strictPort: true,
    host: true,
    allowedHosts: true, // trusted-tailnet dev server, reached by bare MagicDNS name
  },
  preview: {
    port: 4454,
  },
})
