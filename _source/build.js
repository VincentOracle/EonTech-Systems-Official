#!/usr/bin/env node
/* EonTech Systems — static site builder.  Usage:  npm install && npm run build   (run inside _source/) */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const ui = require('./lib/ui');
const { sprite } = require('./lib/icons');
const site = require('./data/site');
const { projects } = require('./data/projects');
const placeholders = require('./lib/placeholders');

const version = Date.now().toString(36);
const pageModules = ['home', 'about', 'services', 'portfolio', 'caseStudies', 'clients', 'process', 'pricing', 'team', 'careers', 'blog', 'faq', 'contact', 'legal', 'utility'];
const pages = pageModules.flatMap((m) => { try { return require('./pages/' + m); } catch (e) { if (e.code === 'MODULE_NOT_FOUND' && e.message.includes('pages/' + m)) { console.warn('skip', m); return []; } throw e; } });

let count = 0;
const written = [];
for (const p of pages) {
  const depth = p.file.split('/').length - 1;
  const ctx = { root: '../'.repeat(depth), page: p, icons: new Set(), version };
  const header = ui.header(ctx);               // header first so its icons register
  const body = p.body(ctx);
  const footer = ui.footer(ctx);
  const head = ui.head(ctx, p);
  const html = `${head}\n${header}\n${body}\n${footer}\n${sprite(ctx)}\n<script src="${ctx.root}js/main.min.js?v=${version}" defer></script>\n</body>\n</html>\n`;
  const out = path.join(ROOT, p.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  written.push(p); count++;
}

// Placeholders, CSS/JS, sitemap, robots, manifest
const ph = placeholders.make(ROOT, projects);
let esbuild; try { esbuild = require('esbuild'); } catch (e) { try { esbuild = require('/home/claude/proj/tools/node_modules/esbuild'); } catch (e2) {} }
fs.mkdirSync(path.join(ROOT, 'css'), { recursive: true }); fs.mkdirSync(path.join(ROOT, 'js'), { recursive: true });
if (esbuild) {
  esbuild.buildSync({ entryPoints: [path.join(__dirname, 'assets/style.css')], outfile: path.join(ROOT, 'css/style.min.css'), minify: true, bundle: false, loader: { '.css': 'css' } });
  esbuild.buildSync({ entryPoints: [path.join(__dirname, 'assets/main.js')], outfile: path.join(ROOT, 'js/main.min.js'), minify: true, target: 'es2017' });
} else {
  fs.copyFileSync(path.join(__dirname, 'assets/style.css'), path.join(ROOT, 'css/style.min.css'));
  fs.copyFileSync(path.join(__dirname, 'assets/main.js'), path.join(ROOT, 'js/main.min.js'));
  console.warn('esbuild not found — copied unminified assets (run npm install for minified output).');
}
const today = new Date().toISOString().slice(0, 10);
const prio = (f) => (f === 'index.html' ? '1.0' : f.startsWith('case-studies/') ? '0.7' : ['project.html', 'service.html', 'contact.html'].includes(f) ? '0.9' : '0.6');
const urls = written.filter((p) => !p.noindex).map((p) => `  <url><loc>${site.url}/${p.file === 'index.html' ? '' : p.file}</loc><lastmod>${today}</lastmod><changefreq>${p.file.startsWith('blog') ? 'monthly' : 'weekly'}</changefreq><priority>${prio(p.file)}</priority></url>`).join('\n');
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /_source/\n\nSitemap: ${site.url}/sitemap.xml\n`);
fs.writeFileSync(path.join(ROOT, 'manifest.webmanifest'), JSON.stringify({ name: 'EonTech Systems', short_name: 'EonTech', start_url: '/', display: 'standalone', background_color: '#081230', theme_color: '#081230', icons: [{ src: 'img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }] }));
console.log(`Built ${count} pages · ${ph} placeholder images created · v${version}`);
