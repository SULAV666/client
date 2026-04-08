import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Note: Proxy is only for local development. 
    // In production, the 'api.js' file uses the VITE_API_URL instead.
    proxy: {
      '/api': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000'
    }
  },
  build: {
    // This ensures the build is optimized for production
    outDir: 'dist',
    sourcemap: false
  }
});