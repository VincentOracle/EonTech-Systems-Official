const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, services, u, wa } = ui;

module.exports = [{
  file: 'service.html',
  title: 'IT Services in Nairobi | Web, Apps, ERP, AI, Cloud & Cyber Security — EonTech Systems',
  desc: 'Websites & mobile apps, UI/UX, data & AI, digital marketing, IT support, bulk SMS, cloud, cyber security, custom software and ERP/CRM/POS — delivered by EonTech Systems in Nairobi.',
  keywords: 'IT services Nairobi, web development Kenya, ERP Kenya, bulk SMS Kenya, cyber security Kenya, cloud computing Kenya, custom software Kenya',
  schema: [S.crumbs([['Home', ''], ['Services', 'service.html']]), ...services.map((s) => ({ '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.long, provider: { '@id': 'https://eontechsystems.com/#org' }, areaServed: 'Kenya', url: S.abs('service.html#' + s.id) }))],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const rows = services.map((s, i) => {
      const rel = projects.filter((p) => p.services.join(' ').toLowerCase().includes(s.title.split(' ')[0].toLowerCase())).slice(0, 0);
      return `<article class="svc-row" id="${s.id}"><div class="container split ${i % 2 ? 'split--rev' : ''}">
  <div class="reveal"><span class="ic-box">${ic(s.icon)}</span><h2 style="margin-top:1rem">${s.title}</h2><p class="lead">${s.long}</p>
    <ul class="pts">${s.points.map((p) => `<li>${ic('circle-check')}<span>${p}</span></li>`).join('')}</ul>
    <div class="btn-row"><a class="btn btn--primary" href="${u(ctx, 'contact.html?service=' + s.id + '#contact-form')}">${s.cta}${ic('arrow-right')}</a><a class="btn btn--wa" href="${wa('Hello EonTech, I am interested in ' + s.title + '.')}" target="_blank" rel="noopener">${ic('brand:whatsapp')}WhatsApp</a><a class="btn btn--outline" href="${u(ctx, 'project.html')}">See projects</a></div></div>
  <div class="media reveal"><img src="${ctx.root}img/${s.img}" alt="${s.title} — EonTech Systems" width="900" height="520" loading="lazy"></div>
</div></article>`;
    }).join('');
    return `${ui.pageHero(ctx, { eyebrow: 'What we offer', title: 'Digital services to power <span class="grad-text">your growth</span>', lead: 'Ten service lines, one accountable team. Pick a capability below or tell us your goal and we’ll recommend the right solution.', crumbs: [['Services']], actions: `<a class="btn btn--primary" href="${u(ctx, 'contact.html#contact-form')}">Get a free quote${ic('arrow-right')}</a>` })}
<section class="sec sec--weave" style="padding-block:2.4rem"><div class="container"><div class="ind-grid">${services.map((s) => `<a class="ind" href="#${s.id}">${ic(s.icon)}<span>${s.title}</span></a>`).join('')}</div></div></section>
<section class="sec sec--white" style="padding-block:1rem">${rows}</section>
${ui.ctaBand(ctx, { source: 'services-cta' })}`;
  },
}];
