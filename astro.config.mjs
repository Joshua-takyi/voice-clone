// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwindcss()],
  },

  adapter: vercel({
    imagesConfig: {
      sizes: [320, 640, 1280],
    },
    webAnalytics: {
      enabled: true,
    },
    imageService: true,
  }),
});
