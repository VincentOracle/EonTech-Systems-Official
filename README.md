# EonTech Systems — Website (V2)

Static, dependency-free site (no Bootstrap/jQuery). Upload the **contents of this folder** to your host (cPanel `public_html`, Netlify, etc.). Open `index.html` via any local server to preview (e.g. `python3 -m http.server`).

## 1. Replace the placeholder images (do this first)
Every project has a folder `img/projects/<slug>/` containing generated placeholders:
- `logo.png` – the logo shown on the portfolio grid, hero showcase and marquee
- `shot-1 … shot-4.png` – homepage design, mobile view, inner page, dashboard (shown in the case-study gallery)

**Option A (easiest):** save your real file with the same name and extension (e.g. a real `logo.png`, or overwrite `shot-1.png` with an SVG).
**Option B (PNG/JPG/WebP):** drop `logo.png` / `shot-1.webp` … into the folder, then in `_source/data/projects.js` set `logoExt: 'png'` and/or `shotExt: 'webp'` for that project and rebuild (see §3).
Other images to add/replace: `img/team/` (team photos), `img/og-default.png` (1200×630 social-share image).

## 2. Edit content
All content lives in `_source/data/`:
- `site.js` – phone, email, address, hours, socials, **`formEndpoint`**
- `projects.js` – the 15 portfolio projects: text, stats, links, tech, testimonials
- `services.js`, `nav.js` – services and mega-menu/footer links
Page layouts are in `_source/pages/`, shared header/footer/forms in `_source/lib/ui.js`, styles in `_source/assets/style.css`, behaviour in `_source/assets/main.js`.

## 3. Rebuild after editing
```
cd _source
npm install      # once
npm run build    # regenerates every .html page, sitemap.xml, minified CSS/JS
```

## 4. Lead forms
With `formEndpoint: ''` (default) a submitted form opens WhatsApp with the enquiry pre-filled so no lead is lost. For inbox delivery, create a free Formspree / Web3Forms / Getform endpoint, paste the URL into `_source/data/site.js` → `formEndpoint`, rebuild.

## 5. Dynamic years
Footer © range (`founded`–current year), top-bar "booking for 20XX", and "years of delivery" are computed in the browser — they roll over every January automatically. Set `founded` in `site.js`.

## 6. SEO included
Unique titles/descriptions, canonical URLs, Open Graph/Twitter cards, JSON-LD (Organization, WebSite, Service, FAQ, BreadcrumbList, CreativeWork, BlogPosting), `sitemap.xml`, `robots.txt`, self-hosted fonts, WebP images, lazy loading, deferred JS. After going live, submit `sitemap.xml` in Google Search Console. Legacy filenames (`about.html`, `service.html`, `project.html`, `clients.html`, `careers_eontech.html` …) are kept so old links still work.

## 7. Content to verify before launch (see also CHECKLIST.md)
