import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Reaper',
        short_name: 'Reaper',
        description: 'transmissões do vazio — microblog',
        theme_color: '#060606',
        background_color: '#060606',
        display: 'standalone',
        icons: [
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
  ],
  server: {
    port: 5182,
    proxy: {
      '/api': 'http://localhost:8012',
      '/uploads': 'http://localhost:8012',
    },
  },
})
