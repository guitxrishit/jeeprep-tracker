import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base path MUST match your repo name so assets load correctly on GitHub Pages
export default defineConfig({
  plugins: [react()],
  base: '/jeeprep-tracker/',
})
