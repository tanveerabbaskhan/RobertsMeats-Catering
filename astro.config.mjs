import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://robertsmeatsandcatering.com',
  output: 'static',
  adapter: cloudflare({
    platformProxy: { enabled: true },
  }),
  integrations: [
    sitemap({
      filter: (page) =>
        !page.endsWith('/thank-you/') &&
        !page.endsWith('/testimonials/') &&
        !page.endsWith('/accessibility/'),
      serialize(item) {
        const url = item.url;
        const isHome = url.endsWith('robertsmeatsandcatering.com/');
        const isCoreService =
          url.includes('/catering/') &&
          !url.includes('/menu') &&
          !url.includes('/platters');
        const isFood = url.includes('/menu') || url.includes('/platters') || url.includes('/specialty-meats');
        const priority = isHome ? 1.0 : isCoreService ? 0.85 : isFood ? 0.75 : 0.65;
        return {
          ...item,
          lastmod: new Date().toISOString().split('T')[0],
          changefreq: isHome ? 'weekly' : 'monthly',
          priority,
        };
      },
    }),
  ],
  trailingSlash: 'always',
});
