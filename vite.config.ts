import { rmSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { siteConfig } from './src/content/site.js'

const projectRoot = process.cwd()
const singlePage = { main: resolve(projectRoot, 'index.html') }
const multiplePages = {
  ...singlePage,
  services: resolve(projectRoot, 'services/index.html'),
  gallery: resolve(projectRoot, 'gallery/index.html'),
  about: resolve(projectRoot, 'about/index.html'),
  contact: resolve(projectRoot, 'contact/index.html'),
}

if (siteConfig.siteMode === 'single') {
  for (const page of ['services', 'gallery', 'about', 'contact']) {
    // Yalnızca bu projenin üretilmiş dist alt klasörlerini temizler.
    rmSync(resolve(projectRoot, 'dist', page), { recursive: true, force: true })
  }
}

export default defineConfig({
  plugins: [react()],
  build: {
    emptyOutDir: true,
    rollupOptions: {
      // siteMode "single" ise yalnızca ana sayfa; "multi" ise beş ayrı HTML üretir.
      input: siteConfig.siteMode === 'multi' ? multiplePages : singlePage,
    },
  },
})
