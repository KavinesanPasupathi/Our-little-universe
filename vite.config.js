import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' lets the built site work from any folder / free host (Netlify, GitHub Pages, ...)
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { chunkSizeWarningLimit: 1800, rollupOptions: { output: { manualChunks: { three: ['three'], r3f: ['@react-three/fiber', '@react-three/drei'] } } } },
});
