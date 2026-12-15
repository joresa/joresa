import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use './' base so the build works on any static host (GitHub Pages, Netlify, etc.)
export default defineConfig({
  plugins: [react()],
  base: './',
})
