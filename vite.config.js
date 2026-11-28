import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        id: '/',
        name: 'NutriVie · Journal nutritionnel',
        short_name: 'NutriVie',
        description: 'Journal des repas, suivi nutritionnel, recettes et plans alimentaires.',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        background_color: '#f8f8f1',
        theme_color: '#f8f8f1',
        lang: 'fr',
        categories: ['food', 'health', 'lifestyle'],
        icons: [
          { src: '/android-icon-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: '/web-app-manifest-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
          { src: '/web-app-manifest-192x192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: [
          '**/*.{js,css,html,woff2}',
          'nutrivie-accueil.webp',
          'apple-touch-icon.png',
          'android-icon-192x192.png',
          'web-app-manifest-*.png',
          'favicon-16x16.png',
          'favicon-32x32.png',
        ],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/(?:images\.unsplash\.com\/|media\.base44\.com\/images\/)/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'nutrivie-content-images',
              expiration: { maxEntries: 90, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
