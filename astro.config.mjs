import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.filmhunters.cz',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    sitemap({
      i18n: {
        defaultLocale: 'cs',
        locales: {
          cs: 'cs',
          en: 'en',
          de: 'de',
          fr: 'fr',
          es: 'es',
          ko: 'ko',
          ru: 'ru',
        },
      },
    }),
  ],
  i18n: {
    defaultLocale: 'cs',
    locales: ['cs', 'en', 'de', 'fr', 'es', 'ko', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  vite: {
    build: { cssCodeSplit: false },
  },
});
