import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path for asset URLs.
// '/' is correct when serving from a custom domain root (talent.camplight.net).
// Set env var VITE_BASE to '/<repo-name>/' if ever deploying without a custom domain.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? '/',
})
