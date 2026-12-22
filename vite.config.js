import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/health/', // Para GitHub Pages
  // Three.js pesa 1 MB (274 kB comprimido) y va aparte: solo se descarga en Cuerpo.
  build: { chunkSizeWarningLimit: 1100 },
})
