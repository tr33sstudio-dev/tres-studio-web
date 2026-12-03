import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// base './': funciona igual en GitHub Pages (subcarpeta) que abriendo el sitio en local
export default defineConfig({
  base: './',
  server: { host: true, port: 5180 },
  build: {
    target: 'es2020',
    rollupOptions: { input: { inicio: resolve(import.meta.dirname, 'index.html'), proyecto: resolve(import.meta.dirname, 'proyecto.html') } },
  },
});
