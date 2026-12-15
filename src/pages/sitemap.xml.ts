import type { APIRoute } from 'astro';
import { company, services, locations } from '@/lib/data';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const posts = await getCollection('blog');
  const lastmod = new Date().toISOString().split('T')[0];

  const staticPages = ['/', '/over-ons', '/contact', '/blog', '/review', '/privacy', '/algemene-voorwaarden'];
  const servicePages = services.map((s) => `/diensten/${s.slug}`);
  const locationPages = locations.map((l) => `/locaties/${l.slug}`);
  const blogPages = posts.map((p) => `/blog/${p.slug}`);

  const all = [...staticPages, ...servicePages, ...locationPages, ...blogPages];

  const urls = all
    .map((path) => {
      const priority = path === '/' ? '1.0' : '0.8';
      return `  <url>
    <loc>${company.domain}${path === '/' ? '/' : path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
