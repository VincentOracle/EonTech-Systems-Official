const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { u, site } = ui;
const posts = [
  { slug: 'why-your-business-needs-a-fast-website', img: 'blog/blog-1.webp', date: '2026-01-15', tag: 'Web', title: 'Why your business needs a fast, mobile-first website', desc: 'Speed and mobile usability decide whether visitors stay or leave. Here is what matters and how to fix it.',
    body: ['Most customers in Kenya first meet your business on a phone, often on mobile data. If your page takes more than a few seconds to load, many will leave before seeing your offer.', '<h2>What “fast” really means</h2><p>Aim for the main content to appear in under two seconds on a mid-range phone. That means compressed images (WebP), minimal scripts, self-hosted fonts and a lightweight layout.</p>', '<h2>Mobile-first, not mobile-later</h2><p>Design the phone experience first: thumb-friendly buttons, readable text, one clear action per screen and click-to-call or WhatsApp buttons within reach.</p>', '<h2>Speed helps SEO and sales</h2><p>Search engines favour fast, mobile-friendly sites, and faster pages convert better. A performance-focused rebuild often pays for itself through more enquiries.</p>'] },
  { slug: 'how-ai-can-automate-your-business', img: 'blog/blog-2.webp', date: '2026-02-10', tag: 'AI & Data', title: 'Five practical ways AI can automate your business today', desc: 'You don’t need a research lab. These everyday AI applications save time and money for small and mid-size organisations.',
    body: ['AI is most valuable when it removes repetitive work. Start small and measure the result.', '<h2>1. Customer support assistants</h2><p>Chatbots can answer common questions on your website or WhatsApp, 24/7, and hand over to a human when needed.</p>', '<h2>2. Document and data processing</h2><p>Extract data from forms and invoices, and generate reports automatically.</p>', '<h2>3. Forecasting and dashboards</h2><p>Predict demand, stock needs or cash flow from your own data, shown in a live dashboard.</p>', '<h2>4. Marketing content and lead scoring</h2><p>Draft campaigns faster and prioritise the leads most likely to buy.</p>', '<h2>5. Computer vision</h2><p>Image-based checks — from product quality to crop health — turn photos into decisions.</p>'] },
  { slug: 'choosing-the-right-erp-for-your-organisation', img: 'blog/blog-3.webp', date: '2026-03-05', tag: 'Systems', title: 'Choosing the right ERP or CRM for your organisation', desc: 'A practical checklist to select, scope and roll out a business management system without wasting budget.',
    body: ['An ERP or CRM should reduce admin, not add to it. Before you buy or build, get clear on what you need.', '<h2>Map your workflows first</h2><p>List how sales, stock, finance and customer service really work today and where time is lost.</p>', '<h2>Off-the-shelf vs custom</h2><p>Off-the-shelf tools are quick to start; custom systems fit unusual processes and integrate with M-Pesa and local tools. Often a hybrid works best.</p>', '<h2>Plan adoption</h2><p>Training, data migration and a phased roll-out matter as much as the software. Appoint an internal champion and measure usage.</p>'] },
];
const idx = {
  file: 'blog.html',
  title: 'Insights & Blog | Web, AI and Business Technology Guides — EonTech Systems',
  desc: 'Practical guides on websites, AI, data and business systems from the EonTech Systems team in Nairobi.',
  schema: [S.crumbs([['Home', ''], ['Blog', 'blog.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    return `${ui.pageHero(ctx, { eyebrow: 'Insights', title: 'Ideas to <span class="grad-text">grow smarter</span>', lead: 'Practical guides on websites, AI, data and business systems.', crumbs: [['Blog']] })}
<section class="sec sec--weave"><div class="container"><div class="grid g3">${posts.map((p, i) => `<article class="card post reveal" style="--d:${i * 70}ms"><a href="${u(ctx, 'blog/' + p.slug + '.html')}"><img src="${ctx.root}img/${p.img}" alt="" width="800" height="500" loading="lazy"></a><div class="post__b"><span class="chip" style="align-self:flex-start">${p.tag}</span><h3><a href="${u(ctx, 'blog/' + p.slug + '.html')}">${p.title}</a></h3><p>${p.desc}</p><a class="more" style="color:var(--blue);font-weight:600;display:inline-flex;gap:.4em" href="${u(ctx, 'blog/' + p.slug + '.html')}">Read article${ic('arrow-right')}</a></div></article>`).join('')}</div></div></section>
${ui.ctaBand(ctx, { source: 'blog-cta' })}`;
  },
};
const articles = posts.map((p) => ({
  file: `blog/${p.slug}.html`, title: p.title, desc: p.desc, ogType: 'article', ogImage: 'img/og-default.png',
  schema: [S.crumbs([['Home', ''], ['Blog', 'blog.html'], [p.title, `blog/${p.slug}.html`]]), { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.desc, datePublished: p.date, author: { '@type': 'Organization', name: site.name }, publisher: { '@id': `${site.url}/#org` }, mainEntityOfPage: S.abs(`blog/${p.slug}.html`) }],
  body(ctx) {
    return `${ui.pageHero(ctx, { eyebrow: p.tag, title: p.title, lead: p.desc, crumbs: [['Blog', 'blog.html'], [p.title]] })}
<section class="sec sec--white"><div class="container"><article class="prose"><p>${p.body[0]}</p>${p.body.slice(1).join('')}<p><a class="btn btn--primary" style="text-decoration:none;color:#031a12" href="${u(ctx, 'contact.html#contact-form')}">Talk to us about your project</a></p></article></div></section>
${ui.ctaBand(ctx, { source: 'article-' + p.slug })}`;
  },
}));
module.exports = [idx, ...articles];
