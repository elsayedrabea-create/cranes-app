import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// GitHub Pages serves the app from /cranes-app/
export default defineConfig({
  base: '/cranes-app/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'icon-180.png'],
      manifest: {
        name: 'EZDK Cranes – Rebars',
        short_name: 'EZDK Cranes',
        description: 'Cranes operation, breakdowns and inspections – EZDK Rebars (pilot)',
        lang: 'ar',
        dir: 'rtl',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#14213d',
        theme_color: '#14213d',
        start_url: '/cranes-app/',
        scope: '/cranes-app/',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: { navigateFallback: '/cranes-app/index.html' },
    }),
  ],
})
