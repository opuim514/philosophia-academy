import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/philosophia-academy/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    allowedHosts: [
      '.westus3.adcproxy.io',
    ],
  },
})
