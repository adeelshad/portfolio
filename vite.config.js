import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { SITE_URL } from './src/config/site.js';

function siteSeoPlugin() {
  const baseUrl = SITE_URL.replace(/\/+$/, '');
  const routes = ['/', '/contact'];

  const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${baseUrl}/sitemap.xml\n`;
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map(
      (route) =>
        `  <url>\n    <loc>${baseUrl}${route === '/' ? '' : route}</loc>\n  </url>`
    )
    .join('\n')}\n</urlset>\n`;

  return {
    name: 'site-seo-plugin',
    transformIndexHtml(html) {
      return html.replace(/%SITE_URL%/g, baseUrl);
    },
    buildStart() {
      writeFileSync(resolve(process.cwd(), 'public/robots.txt'), robotsTxt, 'utf8');
      writeFileSync(resolve(process.cwd(), 'public/sitemap.xml'), sitemapXml, 'utf8');
    },
  };
}

export default defineConfig({
  plugins: [react(), siteSeoPlugin()],
});
