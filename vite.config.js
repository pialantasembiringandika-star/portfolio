import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base harus sama dengan nama repositori GitHub agar aset termuat di GitHub Pages
export default defineConfig({
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
})
