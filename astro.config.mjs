import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

export default defineConfig({
  site: 'https://diegoperez-3.github.io',
  base: process.env.PAGES_BASE || '/',
  trailingSlash: 'always',
  integrations: [react()],
  output: 'static',
  devToolbar: { enabled: false },
  vite: { build: { chunkSizeWarningLimit: 600 } },
});
