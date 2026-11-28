import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import {defineConfig} from 'vite';

export default defineConfig({
  // '/' for the real site; the GitHub Pages demo builds with
  // BASE_PATH=/Economic-Motor-Spares-website-demo/ (see .github/workflows).
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  build: {
    target: 'es2020',
  },
  ssr: {
    // Bundle Lenis into the prerender build so Node never has to resolve it.
    noExternal: ['lenis'],
  },
});
