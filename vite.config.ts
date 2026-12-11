import { readFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';

// The header (logo, desktop nav and the mobile menu dialog) lives once in
// src/partials/header.html. Each page has a <!-- header --> marker; this plugin
// swaps it for the partial and marks that page's link in both navs with
// aria-current="page", so a nav change is one edit instead of eight.
// order 'pre': the injected markup goes through Vite's usual HTML handling.
function headerPartial(): Plugin {
  const file = resolve(import.meta.dirname, 'src/partials/header.html');
  return {
    name: 'header-partial',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { filename }) {
        if (!html.includes('<!-- header -->')) return html;
        const page = basename(filename);
        const href = `href="./${page === 'index.html' ? '' : page}"`;
        // Nav links only: the logo also points to "./"
        let marked = 0;
        const header = readFileSync(file, 'utf8').replace(
          new RegExp(`(__link" ${href.replace(/[.]/g, '\\.')})`, 'g'),
          (match) => (marked++, `${match} aria-current="page"`),
        );
        if (marked !== 2)
          throw new Error(`header-partial: ${page} matched ${marked} nav links, expected 2`);
        return html.replace('<!-- header -->', header.trimEnd().replace(/\n/g, '\n    '));
      },
    },
    // Dev server: reload pages when the partial changes
    handleHotUpdate({ file: changed, server }) {
      if (changed === file) server.ws.send({ type: 'full-reload' });
    },
  };
}

// Multi-page app: one HTML entry per section. base './' so the build works from the
// GitHub Pages sub-path (/space-tourism-website/).
export default defineConfig({
  base: './',
  plugins: [headerPartial()],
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
