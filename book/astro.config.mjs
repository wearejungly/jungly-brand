// The brand book. Build it with npm run book. The page reads the repo's own files, so the config hands it the
// repo root as __REPO__, a path that stays right however Astro bundles the page.
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

export default defineConfig({
  outDir: './dist',
  // Relative asset paths, so the page works at any address: an artifact link now, a Cloudflare site later.
  build: { assets: 'assets', assetsPrefix: '.', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: {
    define: { __REPO__: JSON.stringify(fileURLToPath(new URL('..', import.meta.url))) },
  },
});
