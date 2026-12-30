import type { APIRoute } from 'astro';
import { SITE } from '../data/content';

/** Served at /sitemap.xml so the URL Google already knows keeps working. */
const PATHS = ['/', '/work-with-nick/', '/process/', '/checkup/', '/about/', '/contact/', '/privacy-policy/', '/terms/', '/disclaimer/', '/accessibility/'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      PATHS.map((p) => `  <url><loc>${SITE.url}${p}</loc></url>`).join('\n') +
      `\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
