import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Caminhos relativos: o mesmo build serve na Vercel (/) e no GitHub Pages (/Portifolio/).
  base: './',
  plugins: [react()],
})
