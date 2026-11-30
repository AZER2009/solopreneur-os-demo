import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  output: 'static',
  site: 'https://azer2009.github.io',
  base: '/solopreneur-os-demo',
  integrations: [tailwind()],
  server: {
    port: 4321
  }
});
