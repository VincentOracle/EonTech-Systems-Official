const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, industries, u } = ui;

module.exports = [{
  file: 'clients.html',
  title: 'Our Clients & Industries We Serve | EonTech Systems',
  desc: 'See the organisations EonTech Systems has built for — across health, education, e-commerce, policy, trades, design and AI — and the industries we serve.',
  keywords: 'EonTech clients, industries served, web development clients Kenya',
  schema: [S.crumbs([['Home', ''], ['Clients', 'clients.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const groups = industries.map((i) => { const list = projects.filter((p) => p.industry === i.key); return `<div class="card reveal"><span class="ic-box">${ic(i.icon)}</span><h3>${i.label}</h3><ul style="margin:.6rem 0 1rem">${list.map((p) => `<li style="margin:.5rem 0"><a href="${u(ctx, `case-studies/${p.slug}.html`)}" style="display:flex;align-items:center;gap:.7rem;font-weight:600"><img src="${ctx.root}${p.logo}" alt="" width="36" height="36" loading="lazy" style="border-radius:8px;border:1px solid var(--line);object-fit:contain;background:#fff">${p.name}</a></li>`).join('')}</ul><a class="more" style="color:var(--blue);font-weight:600;display:inline-flex;gap:.4em" href="${u(ctx, 'project.html?industry=' + i.key)}">View ${i.label} projects${ic('arrow-right')}</a></div>`; }).join('');
    const extra = ['Banking & Finance', 'Agriculture', 'Hospitality', 'Logistics', 'Manufacturing', 'Real estate', 'NGOs', 'Government', 'SMEs & Start-ups'];
    return `${ui.pageHero(ctx, { eyebrow: 'Clients & industries', title: 'Organisations that <span class="grad-text">trust EonTech</span>', lead: 'From therapy practices and fashion stores to policy institutes and AI start-ups — we adapt our approach to the realities of every sector.', crumbs: [['Clients & Industries']], actions: `<a class="btn btn--primary" href="${u(ctx, 'project.html')}">See all projects${ic('arrow-right')}</a>` })}
<section class="sec sec--weave"><div class="container">${ui.sectionHead('Portfolio by industry', 'Where we’ve delivered')}<div class="grid g3">${groups}</div></div></section>
<section class="sec sec--white"><div class="container">${ui.sectionHead('Beyond the portfolio', 'More sectors we serve', 'Our team also supports organisations in these areas.')}
  <div class="chips" style="justify-content:center">${extra.map((e) => `<span class="chip" style="font-size:.95rem;padding:.6em 1.3em">${e}</span>`).join('')}</div></div></section>
${ui.ctaBand(ctx, { source: 'clients-cta' })}`;
  },
}];
