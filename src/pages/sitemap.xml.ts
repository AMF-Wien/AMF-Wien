import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Wird bei jedem Build erzeugt: Neue Artikel stehen automatisch in der Sitemap.
// Das Impressum fehlt absichtlich (noindex).
export const GET: APIRoute = async ({ site }) => {
  const posts = (await getCollection('blog', ({ data }) => !data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const day = (d: Date) => d.toISOString().slice(0, 10);

  const entries: { path: string; lastmod?: string }[] = [
    { path: '/' },
    { path: '/blog/', lastmod: posts[0] && day(posts[0].data.date) },
    ...posts.map((p) => ({ path: `/blog/${p.slug}/`, lastmod: day(p.data.date) })),
    { path: '/datenschutz/' },
  ];

  const urls = entries.map(({ path, lastmod }) =>
    `  <url><loc>${new URL(path, site).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`);

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
