import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

/** Served at /sitemap.xml so the URL Google already knows keeps working. */
const STATIC_PATHS = [
  '/',
  '/about/',
  '/services/',
  '/blog/',
  '/secondtonone/',
  '/contact/',
  '/privacy-policy/',
  '/terms/',
  '/disclaimer/',
  '/accessibility/',
];

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const entries = [
    ...STATIC_PATHS.map((p) => ({ loc: p, lastmod: undefined as string | undefined })),
    ...posts.map((p) => ({ loc: `/blog/${p.id}/`, lastmod: p.data.date.toISOString().slice(0, 10) })),
  ];
  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    entries
      .map(
        (e) =>
          `  <url><loc>${SITE.url}${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`,
      )
      .join('\n') +
    `\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
