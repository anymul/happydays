import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/happydays/',
  plugins: [
    react(),
    VitePWA({
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.js',
      registerType: 'autoUpdate',
      base: '/happydays/',
      scope: '/happydays/',
      devOptions: {
        enabled: true,
        type: 'module',
      },
      manifest: {
        name: 'Happy Days',
        short_name: 'Happy Days',
        description: 'Track your smoke-free journey, one day at a time.',
        start_url: '/happydays/',
        scope: '/happydays/',
        id: '/happydays/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0d0d0f',
        theme_color: '#0d0d0f',
        categories: ['health', 'lifestyle'],
        icons: [

          {
            src: '/happydays/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },

          {
            src: '/happydays/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/happydays/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        screenshots: [
          {
            src: '/happydays/screenshots/screenshot-mobile.png',
            sizes: '824x1830',
            type: 'image/png',
            form_factor: 'narrow',   // ← fixes mobile warning
            label: 'Happy Days — Track your journey',
          },
          {
            src: '/happydays/screenshots/screenshot-desktop.png',
            sizes: '2963x1494',
            type: 'image/png',
            form_factor: 'wide',     // ← fixes desktop warning
            label: 'Happy Days — Dashboard',
          },
        ],
      },
      workbox: {
        // Cache everything for full offline support
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,webmanifest}'],
        runtimeCaching: [
          {
            // Cache Google Fonts
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
})