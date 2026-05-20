import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://leandrodukievicz.github.io',
  base: '/ninou-landing-page',
  output: 'static',
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
