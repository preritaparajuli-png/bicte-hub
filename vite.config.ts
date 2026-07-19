import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './'),
    },
  },
  server: {
    port: 3000,
    host: '0.0.0.0',
    watch: {
      // Static images in public/ don't need file-watching for HMR.
      // Watching them was crashing the dev server on Windows with EBUSY
      // whenever a file there got touched (saved, synced, AV scan, etc).
      ignored: ['**/public/images/**'],
    },
  },
});