import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// Web (GitHub Pages) is served from /cranes-app/.
// BUILD_TARGET=app builds for the Capacitor phone app (served from the app's own root, no service worker).
const isApp = process.env.BUILD_TARGET === 'app'

export default defineConfig({
  base: isApp ? '/' : '/cranes-app/',
  plugins: [
    react(),
    VitePWA({
      disable: isApp,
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
