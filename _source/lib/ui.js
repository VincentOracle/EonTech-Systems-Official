// Reusable UI partials shared by every page. Each takes `ctx` (page context) first.
const { icon } = require('./icons');
const site = require('../data/site');
const nav = require('../data/nav');
const services = require('../data/services');
const { projects, industries } = require('../data/projects');

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const u = (ctx, href) => (/^(https?:|mailto:|tel:|#)/.test(href) ? href : ctx.root + href);
const wa = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

/* ─────────── <head> ─────────── */
function head(ctx, p) {
  const canonical = `${site.url}/${p.file === 'index.html' ? '' : p.file}`;
  const og = `${site.url}/${p.ogImage || 'img/og-default.png'}`;
  const title = p.title.includes('EonTech') ? p.title : `${p.title} | EonTech Systems`;
  return `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(p.desc)}">
${p.keywords ? `<meta name="keywords" content="${esc(p.keywords)}">` : ''}
<meta name="robots" content="${p.noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large'}">
<meta name="theme-color" content="#081230">
<meta name="author" content="EonTech Systems">
<meta name="eon-form-endpoint" content="${esc(site.formEndpoint)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="${p.ogType || 'website'}">
<meta property="og:site_name" content="EonTech Systems">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(p.desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${og}">
<meta property="og:locale" content="en_KE">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(p.desc)}">
<meta name="twitter:image" content="${og}">
<link rel="icon" type="image/png" href="${ctx.root}img/favicon.png">
<link rel="apple-touch-icon" href="${ctx.root}img/apple-touch-icon.png">
<link rel="manifest" href="${ctx.root}manifest.webmanifest">
<link rel="preload" href="${ctx.root}fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ctx.root}fonts/space-grotesk-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ctx.root}css/style.min.css?v=${ctx.version}">
${(p.schema || []).map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>
<body class="${p.bodyClass || ''}" data-page="${p.file}">
<a class="skip-link" href="#main">Skip to content</a>`;
}

/* ─────────── Top bar + header + mega menu ─────────── */
function topbar(ctx) {
  const soc = site.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" class="tb-soc">${icon(ctx, s.icon)}</a>`).join('');
  return `<div class="topbar" role="region" aria-label="Quick contact">
  <div class="container topbar__in">
    <div class="topbar__info">
      <a href="mailto:${site.email}">${icon(ctx, 'mail')}<span>${site.email}</span></a>
      <a href="tel:${site.phoneIntl}">${icon(ctx, 'phone')}<span>${site.phone}</span></a>
      <span class="hide-lg">${icon(ctx, 'map-pin')}<span>${site.address}</span></span>
    </div>
    <p class="topbar__note hide-xl"><span class="pulse-dot"></span>Now booking new projects for <span data-year>2026</span></p>
    <div class="topbar__soc">${soc}</div>
  </div>
</div>`;
}

function megaPanel(ctx, item) {
  const cols = item.cols.map((c) => `<div class="mega__col"><h3 class="mega__title">${c.title}</h3><ul>${c.links.map((l) => `<li><a class="mega__link" href="${u(ctx, l.href)}"><span class="mega__ic">${icon(ctx, l.icon)}</span><span><b>${l.label}</b>${l.desc ? `<small>${l.desc}</small>` : ''}</span></a></li>`).join('')}</ul></div>`).join('');
  const feat = item.featured ? `<div class="mega__col mega__feat"><h3 class="mega__title">${item.featured.title}</h3><ul>${item.featured.items.map((f) => `<li><a class="mega__proj" href="${u(ctx, f.href)}"><img src="${ctx.root}${f.logo}" alt="" width="44" height="44" loading="lazy"><span><b>${f.label}</b><small>${f.sub}</small></span>${icon(ctx, 'arrow-right')}</a></li>`).join('')}</ul></div>` : '';
  const promo = item.promo ? `<aside class="mega__promo"><span class="mega__promo-ic">${icon(ctx, item.promo.icon)}</span><h3>${item.promo.title}</h3><p>${item.promo.text}</p><a class="btn btn--primary btn--sm" href="${u(ctx, item.promo.href)}">${item.promo.cta}${icon(ctx, 'arrow-right')}</a></aside>` : '';
  return `<div class="mega" id="mega-${item.key}" role="region" aria-label="${item.label} menu" hidden><div class="container mega__in ${item.wide ? 'mega__in--wide' : ''}">${cols}${feat}${promo}</div></div>`;
}

function header(ctx) {
  const items = nav.main.map((it) => {
    const active = ctx.page.file === it.href || (it.cols && it.cols.some((c) => c.links.some((l) => l.href.split('#')[0].split('?')[0] === ctx.page.file))) || (it.key === 'portfolio' && ctx.page.file.startsWith('case-studies/'));
    if (!it.cols) return `<li class="nav__item"><a class="nav__link${active ? ' is-active' : ''}" href="${u(ctx, it.href)}"${active ? ' aria-current="page"' : ''}>${it.label}</a></li>`;
    return `<li class="nav__item has-mega" data-mega="${it.key}"><button class="nav__link nav__btn${active ? ' is-active' : ''}" type="button" aria-expanded="false" aria-controls="mega-${it.key}">${it.label}${icon(ctx, 'chevron-down')}</button>${megaPanel(ctx, it)}</li>`;
  }).join('');

  // Mobile drawer (accordion version of the same data)
  const mob = nav.main.map((it) => {
    if (!it.cols) return `<li><a class="drawer__link" href="${u(ctx, it.href)}">${it.label}</a></li>`;
    const links = it.cols.flatMap((c) => c.links);
    return `<li class="drawer__acc"><button class="drawer__link drawer__btn" type="button" aria-expanded="false">${it.label}${icon(ctx, 'chevron-down')}</button><div class="drawer__sub" hidden><ul>${links.map((l) => `<li><a href="${u(ctx, l.href)}">${icon(ctx, l.icon)}<span>${l.label}</span></a></li>`).join('')}</ul>${it.key === 'portfolio' ? `<a class="drawer__all" href="${u(ctx, 'project.html')}">View all projects${icon(ctx, 'arrow-right')}</a>` : ''}</div></li>`;
  }).join('');

  return `${topbar(ctx)}
<header class="header" id="header">
  <div class="container header__in">
    <a class="brand" href="${u(ctx, 'index.html')}" aria-label="EonTech Systems — home"><img src="${ctx.root}img/logo.png" alt="EonTech Systems" width="200" height="57"></a>
    <nav class="nav" aria-label="Primary"><ul class="nav__list">${items}</ul></nav>
    <div class="header__cta">
      <a class="btn btn--ghost btn--sm hide-md" href="${wa('Hello EonTech Systems, I would like to discuss a project.')}" target="_blank" rel="noopener">${icon(ctx, 'brand:whatsapp')}WhatsApp</a>
      <a class="btn btn--primary btn--sm" href="${u(ctx, 'contact.html#contact-form')}">Get a Free Quote${icon(ctx, 'arrow-right')}</a>
      <button class="burger" id="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>
    </div>
  </div>
  <div class="mega-scrim" id="megaScrim" hidden></div>
</header>
<div class="drawer" id="drawer" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Site menu">
  <div class="drawer__panel">
    <div class="drawer__head"><img src="${ctx.root}img/logo.png" alt="EonTech Systems" width="150" height="43"><button class="drawer__close" type="button" aria-label="Close menu">${icon(ctx, 'x')}</button></div>
    <ul class="drawer__list">${mob}</ul>
    <div class="drawer__foot">
      <a class="btn btn--primary btn--block" href="${u(ctx, 'contact.html#contact-form')}">Get a Free Quote${icon(ctx, 'arrow-right')}</a>
      <a class="btn btn--ghost btn--block" href="${wa('Hello EonTech Systems, I would like to discuss a project.')}" target="_blank" rel="noopener">${icon(ctx, 'brand:whatsapp')}Chat on WhatsApp</a>
      <div class="drawer__contact"><a href="tel:${site.phoneIntl}">${icon(ctx, 'phone')}${site.phone}</a><a href="mailto:${site.email}">${icon(ctx, 'mail')}${site.email}</a></div>
    </div>
  </div>
  <div class="drawer__scrim" data-close></div>
</div>
<main id="main">`;
}

/* ─────────── Page hero (inner pages) ─────────── */
function pageHero(ctx, { eyebrow, title, lead, crumbs = [], actions = '', extra = '' }) {
  const trail = [['Home', 'index.html'], ...crumbs];
  return `<section class="phero fx-bg">
  <div class="phero__bg" aria-hidden="true"></div>
  <div class="container phero__in">
    <nav class="crumbs" aria-label="Breadcrumb"><ol>${trail.map(([l, h], i) => `<li>${h && i < trail.length - 1 ? `<a href="${u(ctx, h)}">${l}</a>` : `<span aria-current="page">${l}</span>`}</li>`).join('')}</ol></nav>
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1 class="phero__title">${title}</h1>
    ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
    ${actions ? `<div class="btn-row">${actions}</div>` : ''}
    ${extra}
  </div>
</section>`;
}

/* ─────────── Reusable section header ─────────── */
const sectionHead = (eyebrow, title, lead = '', center = true) => `<header class="sec-head${center ? ' sec-head--c' : ''} reveal"><p class="eyebrow">${eyebrow}</p><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</header>`;

/* ─────────── Lead form (used in CTA band, contact page & popup) ─────────── */
function leadForm(ctx, { id = 'lead', compact = false, source = 'website', submit = 'Request my free consultation' } = {}) {
  const opts = services.map((s) => `<option>${s.title}</option>`).join('');
  return `<form class="form${compact ? ' form--compact' : ''}" data-lead-form data-source="${source}" novalidate>
  <div class="form__grid">
    <label class="field"><span>Full name</span><input name="name" type="text" autocomplete="name" required placeholder="Jane Wanjiru"></label>
    <label class="field"><span>Phone / WhatsApp</span><input name="phone" type="tel" autocomplete="tel" required placeholder="+254 7XX XXX XXX"></label>
    <label class="field"><span>Email</span><input name="email" type="email" autocomplete="email" required placeholder="you@company.com"></label>
    <label class="field"><span>I’m interested in</span><select name="service" required><option value="">Select a service…</option>${opts}<option>Something else</option></select></label>
    ${compact ? '' : `<label class="field field--full"><span>Tell us about your project</span><textarea name="message" rows="4" placeholder="Goals, timeline, budget range — whatever you know so far."></textarea></label>`}
  </div>
  <input type="text" name="_gotcha" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
  <button class="btn btn--primary btn--lg btn--block" type="submit">${submit}${icon(ctx, 'send')}</button>
  <p class="form__note">${icon(ctx, 'lock')}We reply within 24 hours. No spam — your details are never shared.</p>
  <p class="form__status" role="status" aria-live="polite"></p>
</form>`;
}

/* ─────────── Big conversion band ─────────── */
function ctaBand(ctx, { title = 'Ready to turn your idea into a high-performing digital system?', text = 'Tell us what you’re building. You’ll get a clear plan, honest timeline and a no-obligation quote within 24 hours.', source = 'cta-band' } = {}) {
  return `<section class="cta-band fx-bg" id="start">
  <div class="cta-band__bg" aria-hidden="true"></div>
  <div class="container cta-band__in">
    <div class="cta-band__copy reveal">
      <p class="eyebrow">Let’s work together</p>
      <h2>${title}</h2>
      <p class="lead">${text}</p>
      <ul class="ticks">
        <li>${icon(ctx, 'circle-check')}Free 30-minute discovery call</li>
        <li>${icon(ctx, 'circle-check')}Fixed-price quote, no hidden fees</li>
        <li>${icon(ctx, 'circle-check')}1 month free post-launch support</li>
      </ul>
      <div class="btn-row">
        <a class="btn btn--wa" href="${wa('Hello EonTech Systems, I would like a quote for a project.')}" target="_blank" rel="noopener">${icon(ctx, 'brand:whatsapp')}Chat on WhatsApp</a>
        <a class="btn btn--ghost" href="tel:${site.phoneIntl}">${icon(ctx, 'phone')}${site.phone}</a>
      </div>
    </div>
    <div class="cta-band__form glass reveal">${leadForm(ctx, { compact: true, source })}</div>
  </div>
</section>`;
}

/* ─────────── Project card (logo tile with hover overlay) ─────────── */
function projectTile(ctx, p, { delay = 0 } = {}) {
  return `<article class="tile reveal" data-industry="${p.industry}" data-name="${esc((p.name + ' ' + p.industryLabel + ' ' + p.tech.join(' ')).toLowerCase())}" style="--accent:${p.accent};--d:${delay}ms">
  <div class="tile__face">
    <img src="${ctx.root}${p.logo}" alt="${esc(p.name)} logo" width="320" height="200" loading="lazy" decoding="async">
    <span class="tile__ind">${p.industryLabel}</span>
  </div>
  <div class="tile__over">
    <h3>${p.name}</h3>
    <p>${p.short}</p>
    <div class="tile__btns">
      <a class="btn btn--primary btn--sm" href="${u(ctx, `case-studies/${p.slug}.html`)}">Case study${icon(ctx, 'arrow-right')}</a>
      <a class="btn btn--light btn--sm" href="${p.url}" target="_blank" rel="noopener noreferrer" aria-label="${p.urlLabel}: ${esc(p.name)} (opens in a new tab)">${p.kind === 'github' ? icon(ctx, 'brand:github') : icon(ctx, 'external-link')}${p.kind === 'github' ? 'GitHub' : 'Live site'}</a>
    </div>
  </div>
</article>`;
}

/* ─────────── Footer + floating widgets + lead popup ─────────── */
function footer(ctx) {
  const svc = services.slice(0, 7).map((s) => `<li><a href="${u(ctx, `service.html#${s.id}`)}">${s.title}</a></li>`).join('');
  const comp = nav.footerCompany.map(([l, h]) => `<li><a href="${u(ctx, h)}">${l}</a></li>`).join('');
  const legal = nav.footerLegal.map(([l, h]) => `<a href="${u(ctx, h)}">${l}</a>`).join('');
  const soc = site.socials.map((s) => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.name}" class="soc">${icon(ctx, s.icon)}</a>`).join('');
  return `</main>
<footer class="footer fx-bg">
  <div class="footer__bg" aria-hidden="true"></div>
  <div class="container footer__top">
    <div class="footer__brand">
      <a href="${u(ctx, 'index.html')}" aria-label="EonTech Systems — home"><img src="${ctx.root}img/logo.png" alt="EonTech Systems" width="190" height="54" loading="lazy"></a>
      <p>${site.tagline} Serving businesses, institutions and start-ups across Kenya, East Africa and beyond.</p>
      <div class="socs">${soc}</div>
    </div>
    <nav class="footer__col" aria-label="Services"><h3>Services</h3><ul>${svc}<li><a href="${u(ctx, 'service.html')}">All services →</a></li></ul></nav>
    <nav class="footer__col" aria-label="Company"><h3>Company</h3><ul>${comp}</ul></nav>
    <div class="footer__col footer__contact">
      <h3>Get in touch</h3>
      <ul>
        <li>${icon(ctx, 'map-pin')}<span>${site.address}<br>${site.postal}</span></li>
        <li>${icon(ctx, 'phone')}<a href="tel:${site.phoneIntl}">${site.phone}</a></li>
        <li>${icon(ctx, 'mail')}<a href="mailto:${site.email}">${site.email}</a></li>
        <li>${icon(ctx, 'clock')}<span>${site.hours}</span></li>
      </ul>
      <a class="btn btn--primary btn--sm" href="${u(ctx, 'contact.html#contact-form')}">Start a project${icon(ctx, 'arrow-right')}</a>
    </div>
  </div>
  <div class="container footer__bar">
    <p>© <span data-year-range data-since="${site.founded}">${site.founded}–2026</span> EonTech Systems. All rights reserved.</p>
    <p class="footer__legal">${legal}</p>
  </div>
</footer>

<div class="float">
  <a class="float__wa" href="${wa('Hello EonTech Systems, I found you on your website and would like to talk.')}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${icon(ctx, 'brand:whatsapp')}<span>Chat with us</span></a>
  <button class="float__top" id="toTop" type="button" aria-label="Back to top">${icon(ctx, 'arrow-up')}</button>
</div>

<div class="modal" id="leadModal" role="dialog" aria-modal="true" aria-labelledby="leadTitle" aria-hidden="true">
  <div class="modal__scrim" data-close></div>
  <div class="modal__box glass">
    <button class="modal__x" type="button" aria-label="Close" data-close>${icon(ctx, 'x')}</button>
    <p class="eyebrow">Free for new clients</p>
    <h2 id="leadTitle">Get a free consultation & website audit</h2>
    <p class="lead">Tell us about your project — we’ll send a clear plan and quote within 24 hours.</p>
    ${leadForm(ctx, { compact: true, source: 'popup', submit: 'Claim my free consultation' })}
  </div>
</div>

<div class="cookie" id="cookie" role="region" aria-label="Cookie notice" hidden>
  <p>We use essential cookies and light analytics to improve your experience. See our <a href="${u(ctx, 'cookies-policy.html')}">Cookies Policy</a>.</p>
  <button class="btn btn--primary btn--sm" type="button" id="cookieOk">Got it</button>
</div>
<div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="lightbox__x" type="button" aria-label="Close">${icon(ctx, 'x')}</button><button class="lightbox__nav lightbox__prev" type="button" aria-label="Previous">${icon(ctx, 'chevron-left')}</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox__nav lightbox__next" type="button" aria-label="Next">${icon(ctx, 'chevron-right')}</button></div>`;
}

module.exports = { esc, u, wa, head, header, footer, pageHero, sectionHead, leadForm, ctaBand, projectTile, projects, industries, services, site };
