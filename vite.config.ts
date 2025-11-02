import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: [
      '.netlify.app', // izinkan semua subdomain Netlify
      'devserver-main--relaxed-moonbeam-7d8754.netlify.app', // domain spesifik kamu (opsional)
    ],
  },
})
