import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

/** Node build of `src/entry-server.tsx`, used only by `scripts/prerender.mjs` after the main build. */
export default defineConfig({
  plugins: [react()],
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist/prerender',
    emptyOutDir: true,
  },
})
