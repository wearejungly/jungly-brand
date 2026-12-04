// The brand book. Build it with npm run book. The page reads the repo's own files, so the config hands it the
// repo root as __REPO__, a path that stays right however Astro bundles the page.
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

const REPO = fileURLToPath(new URL('..', import.meta.url));

// The page reads the brand files directly, so Vite doesn't know about them. In dev, restart the server when one
// changes, so the open page shows the new colors or drawings.
const watchBrandFiles = {
  name: 'watch-brand-files',
  configureServer(server) {
    const dirs = ['foundations', 'characters'].map((d) => REPO + d);
    server.watcher.add(dirs);
    server.watcher.on('change', (file) => { if (dirs.some((d) => file.startsWith(d))) server.restart(); });
  },
};

export default defineConfig({
  outDir: './dist',
  // Relative asset paths, so the page works at any address: an artifact link now, a Cloudflare site later.
  build: { assets: 'assets', assetsPrefix: '.', inlineStylesheets: 'always' },
  devToolbar: { enabled: false },
  vite: {
    define: { __REPO__: JSON.stringify(REPO) },
    plugins: [watchBrandFiles],
  },
});
