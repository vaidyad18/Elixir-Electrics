// Writes one HTML file per page, plus the sitemap, robots.txt and redirect rules, into dist/.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { allPaths, getPageMeta, legacy, renderApp, renderHead, siteUrl } from '../dist-ssr/entry-server.js';

const dist = 'dist';
const font = readdirSync(join(dist, 'assets')).find((f) => /^archivo-latin-wdth-normal.*\.woff2$/.test(f));
if (!font) throw new Error('Heading font not found in dist/assets');
const template = readFileSync(join(dist, 'index.html'), 'utf8').replace(
  '<!--head-->',
  `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />\n    <!--head-->`,
);

const write = (file, path) => {
  const html = template.replace('<!--head-->', () => renderHead(path)).replace('<!--app-->', () => renderApp(path));
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), html);
};
for (const path of allPaths) write(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, path);
write('404.html', '/404');

const urls = allPaths.filter((p) => !getPageMeta(p).noindex);
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((p) => `  <url><loc>${siteUrl}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

const moves = Object.entries(legacy);
writeFileSync(join(dist, '_redirects'), `${moves.map(([from, to]) => `${from} ${to} 301`).join('\n')}\n`);

const escape = (s) => s.slice(1).replace(/[.\\]/g, '\\$&');
writeFileSync(
  join(dist, '.htaccess'),
  `ErrorDocument 404 /404.html
DirectorySlash Off
Options -Indexes
AddType image/webp .webp
AddType font/woff2 .woff2

<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /

# Addresses from the previous website. THE_REQUEST avoids matching internal rewrites to index.html.
${moves
  .map(([from, to]) =>
    from === '/index.html'
      ? `RewriteCond %{THE_REQUEST} \\s/index\\.html[\\s?]\nRewriteRule ^index\\.html$ / [R=301,L]`
      : `RewriteRule ^${escape(from)}/?$ ${to} [R=301,L]`,
  )
  .join('\n')}

# Clean addresses without a trailing slash
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+)/$ /$1 [R=301,L]
RewriteCond %{REQUEST_FILENAME}/index.html -f
RewriteRule ^(.+[^/])$ $1/index.html [L]
</IfModule>

<IfModule mod_headers.c>
<FilesMatch "-[A-Za-z0-9_-]{8}\\.(js|css|webp|woff2)$">
Header set Cache-Control "public, max-age=31536000, immutable"
</FilesMatch>
</IfModule>
`,
);

rmSync('dist-ssr', { recursive: true });
console.log(`Prerendered ${allPaths.length} pages and 404.html, ${urls.length} sitemap entries, ${moves.length} redirects`);
