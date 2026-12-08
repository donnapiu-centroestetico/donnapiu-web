import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Sito statico: massima velocità e SEO. Quando serviranno prenotazioni/pagamenti basta aggiungere
// un adapter (es. @astrojs/vercel) e le route server in src/pages/api: le pagine restano statiche.
export default defineConfig({
  site: 'https://donnapiucentroestetico.com',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'always' }, // niente CSS bloccante: ~6 KB gzip per pagina
  integrations: [sitemap({ filter: (p) => !p.includes('/design-system/') })],
});
