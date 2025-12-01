import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/chipify/projects/1ef1af5c-bc20-4244-acab-a0a9b5b6a37f/preview',
  plugins: [react()],
  server: {
    port: 5194,
    host: true,
    strictPort: true,
    hmr: {
      // HMR will be proxied through our backend
      port: 5194,
    },
  },
})
