
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './', // nécessaire pour GitHub Pages
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon-180x180.png'],
      workbox: { globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'] },
      manifest: {
        name: 'Ilaikoo',
        short_name: 'Ilaikoo',
        description: 'Gestion des dépenses prévues en Ariary',
        lang: 'fr',
        display: 'standalone',
        start_url: './',
        scope: './',
        theme_color: '#0E1116',
        background_color: '#0E1116',
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
