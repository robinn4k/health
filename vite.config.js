import { appendFileSync, readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Firma sw.js con la versión publicada. Al cambiar, el navegador lo detecta y la
// app abierta se recarga sola (ver src/main.jsx).
const stampServiceWorker = () => {
  let outDir
  return {
    name: 'stamp-service-worker',
    apply: 'build',
    configResolved(config) { outDir = config.build.outDir },
    closeBundle() {
      const version = createHash('sha256').update(readFileSync(`${outDir}/index.html`)).digest('hex').slice(0, 12)
      appendFileSync(`${outDir}/sw.js`, `\n// versión ${version}\n`)
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), stampServiceWorker()],
  base: '/health/', // Para GitHub Pages
  // Three.js pesa 1 MB (274 kB comprimido) y va aparte: solo se descarga en Cuerpo.
  build: { chunkSizeWarningLimit: 1100 },
})
