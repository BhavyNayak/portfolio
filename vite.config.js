import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, host: true },
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 0,
  },
  ssr: {
    // Bundle these into the prerender build so Node resolves them consistently
    noExternal: ['gsap', 'lenis', 'lucide-react'],
  },
});
