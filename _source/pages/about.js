const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, industries, u, site } = ui;

module.exports = [{
  file: 'about.html',
  title: 'About EonTech Systems | Software, Web & AI Company in Nairobi, Kenya',
  desc: 'Meet EonTech Systems — a Nairobi-based technology company building websites, ERP/CRM systems, mobile apps and AI solutions. Our story, mission, values and team.',
  keywords: 'about EonTech Systems, IT company Nairobi, software company Kenya, technology partner Kenya',
  schema: [S.crumbs([['Home', ''], ['About', 'about.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const values = [['lightbulb', 'Innovation', 'We push boundaries to build solutions that drive progress and transformation.'], ['shield-check', 'Integrity', 'Honest, transparent and ethical in every engagement and every invoice.'], ['handshake', 'Collaboration', 'We work as an extension of your team to achieve shared success.'], ['award', 'Excellence', 'We hold ourselves to the highest standard in design, code and delivery.']];
    return `${ui.pageHero(ctx, { eyebrow: 'About us', title: 'Technology that empowers, <span class="grad-text">not complicates.</span>', lead: 'EonTech Systems is a Nairobi-based engineering and design studio helping organisations across Kenya and beyond turn ideas into reliable digital systems.', crumbs: [['About']], actions: `<a class="btn btn--primary" href="${u(ctx, 'contact.html#contact-form')}">Work with us${ic('arrow-right')}</a><a class="btn btn--ghost" href="${u(ctx, 'team.html')}">Meet the team</a>` })}
<section class="sec sec--white" id="who-we-are"><div class="container split">
  <div class="reveal"><p class="eyebrow">Who we are</p><h2>Your trusted IT partner</h2>
    <p>At EonTech Systems we combine expertise in web, enterprise software, data, AI and cloud with a passion for digital transformation. We take a customer-centric approach — working closely with each client to understand their challenges and deliver solutions that drive measurable results.</p>
    <p>From start-ups to institutions, we maintain the same standards: technical excellence, creative problem-solving and an unwavering commitment to quality. Whether you need a high-converting website, a robust ERP, or a strategic IT roadmap, we deliver scalable systems designed to future-proof your business.</p>
    <ul class="pts" style="grid-template-columns:1fr 1fr"><li>${ic('circle-check')}Founded in ${site.founded}</li><li>${ic('circle-check')}${projects.length} featured projects</li><li>${ic('circle-check')}${industries.length} industries</li><li>${ic('circle-check')}Nairobi-based, globally minded</li></ul></div>
  <div class="media reveal"><img src="${ctx.root}img/about-2.webp" alt="EonTech Systems engineers at work" width="900" height="788" loading="lazy"></div>
</div></section>
<section class="sec sec--weave"><div class="container grid g2">
  <div class="card reveal"><span class="ic-box">${ic('target')}</span><h3>Our mission</h3><p>To empower businesses with cutting-edge technology — ensuring seamless operations and unmatched performance — by delivering solutions that are both scalable and sustainable.</p></div>
  <div class="card reveal" style="--d:80ms"><span class="ic-box">${ic('eye')}</span><h3>Our vision</h3><p>To become a global leader in technological innovation — creating solutions that transform industries and improve lives, building a more connected, sustainable and equitable world.</p></div>
</div></section>
<section class="sec sec--white"><div class="container">
  ${ui.sectionHead('Our foundation', 'Core values that define us')}
  <div class="grid g4">${values.map(([i, t, d], k) => `<div class="card reveal" style="--d:${k * 60}ms"><span class="ic-box">${ic(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>
<section class="band fx-bg"><div class="band__bg" aria-hidden="true"></div><div class="container split" style="align-items:center">
  <div class="media reveal" style="max-width:380px;aspect-ratio:1;margin-inline:auto"><img src="${ctx.root}img/team/vincent.webp" alt="Vincent Were, Co-Founder of EonTech Systems" width="640" height="668" loading="lazy"></div>
  <div class="reveal"><p class="eyebrow">A message from our founder</p><h2 style="color:#fff">“Technology should empower, not complicate.”</h2>
    <p style="color:var(--on-dark-2);font-size:1.1rem">Our mission is to transform your business challenges into innovative solutions that drive growth and efficiency. We’re committed to delivering excellence in every project.</p>
    <p><b style="color:#fff">Vincent Were</b><br><span style="color:var(--on-dark-2)">Co-Founder, EonTech Systems</span></p></div>
</div></section>
<section class="sec sec--weave"><div class="container">
  ${ui.sectionHead('Our journey', 'Milestones')}
  <ol class="timeline" style="max-width:760px;margin-inline:auto">
    <li class="reveal"><b>${site.founded} — Foundation</b><p>EonTech Systems is founded to modernise how Kenyan organisations build and run digital systems.</p></li>
    <li class="reveal"><b>Growth — Expanding services</b><p>Service lines grow from web development into ERP/CRM, data & AI, cloud and cybersecurity.</p></li>
    <li class="reveal"><b>Impact — Across industries</b><p>Delivery for health, education, e-commerce, policy, trades and technology clients — see our <a href="${u(ctx, 'project.html')}" style="color:var(--blue);text-decoration:underline">portfolio</a>.</p></li>
    <li class="reveal"><b><span data-year>2026</span> — Today</b><p>Building AI-enabled systems and growing a regional partner network.</p></li>
  </ol>
</div></section>
${ui.ctaBand(ctx, { source: 'about-cta' })}`;
  },
}];
