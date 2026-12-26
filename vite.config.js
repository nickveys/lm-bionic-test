import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: assets resolve against the served index.html, so the
  // build works at any subpath (e.g. GitHub Pages project site) or domain.
  base: './',
  plugins: [react()],
})
