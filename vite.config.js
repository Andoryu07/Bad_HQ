import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf-8'));

// Relative base so the same build works on GitHub Pages (/Bad_HQ/)
// and inside the Android app (served from the app bundle).
export default defineConfig({
  base: './',
  define: {
    // GitHub passes in the number of the release it is building.
    __APP_VERSION__: JSON.stringify(process.env.BADHQ_VERSION || pkg.version),
  },
  build: {
    outDir: 'dist',
    target: 'es2020',
  },
  plugins: [
    VitePWA({
      // Registered by hand in src/pwa.js (skipped inside the Android app).
      injectRegister: false,
      registerType: 'autoUpdate',
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        id: './',
        name: 'Bad HQ',
        short_name: 'Bad HQ',
        description: 'Lock up your bad habits and watch the clean time pile up.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#F3EEE3',
        theme_color: '#F3EEE3',
        categories: ['health', 'lifestyle', 'productivity'],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache everything (code, styles, fonts, icons) so the app runs fully offline.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,webmanifest}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // Switch to a new version right away. Without these it stays "waiting",
        // and reloading keeps showing the old one until every tab is closed.
        skipWaiting: true,
        clientsClaim: true,
      },
    }),
  ],
});
