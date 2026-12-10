import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Multi-page app: one HTML entry per section. base './' so the build works from the
// GitHub Pages sub-path (/space-tourism-website/).
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        destination: resolve(import.meta.dirname, 'destination.html'),
        crew: resolve(import.meta.dirname, 'crew.html'),
        technology: resolve(import.meta.dirname, 'technology.html'),
      },
    },
  },
});
