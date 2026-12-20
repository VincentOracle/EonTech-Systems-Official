const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, industries, u } = ui;

module.exports = [{
  file: 'project.html',
  title: 'Portfolio & Case Studies | Websites, Systems & AI Projects by EonTech Systems',
  desc: `Explore ${projects.length} projects delivered by EonTech Systems across health, e-commerce, education, policy, trades and AI — with live sites and full case studies showing the problem, solution and measurable impact.`,
  keywords: 'EonTech portfolio, web development case studies Kenya, website projects Nairobi, software case study, AI projects Kenya',
  schema: [S.crumbs([['Home', ''], ['Portfolio', 'project.html']]), { '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'EonTech Systems Portfolio', url: S.abs('project.html'), hasPart: projects.map((p) => ({ '@type': 'CreativeWork', name: p.name, url: S.abs(`case-studies/${p.slug}.html`) })) }],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const counts = (k) => projects.filter((p) => p.industry === k).length;
    return `${ui.pageHero(ctx, {
      eyebrow: 'Our work', title: 'Systems & websites that <span class="grad-text">move the needle</span>',
      lead: `${projects.length} projects across ${industries.length} industries. Hover a logo to visit the live site or open the full case study — the problem, our solution and the impact.`,
      crumbs: [['Portfolio']],
      actions: `<a class="btn btn--primary" href="${u(ctx, 'contact.html#contact-form')}">Start your project${ic('arrow-right')}</a><a class="btn btn--ghost" href="#portfolio">Browse projects</a>`,
    })}
<section class="sec sec--weave" id="portfolio">
  <div class="container">
    <div class="filters" role="group" aria-label="Filter projects by industry">
      <button class="filter" data-f="all" aria-pressed="true" type="button">All<small>${projects.length}</small></button>
      ${industries.map((i) => `<button class="filter" data-f="${i.key}" aria-pressed="false" type="button">${i.label}<small>${counts(i.key)}</small></button>`).join('')}
    </div>
    <div class="pf-search">${ic('search')}<input id="pfSearch" type="search" placeholder="Search projects, industries or technologies…" aria-label="Search projects"></div>
    <div class="tiles" id="tiles">${projects.map((p, i) => ui.projectTile(ctx, p, { delay: (i % 8) * 50 })).join('')}</div>
    <p class="pf-empty" id="pfEmpty" hidden>No projects match your search. <a href="${u(ctx, 'contact.html')}" style="color:var(--blue);text-decoration:underline">Tell us what you need</a> and we’ll build it.</p>
    <p class="lead" style="text-align:center;margin-top:2.4rem;font-size:.95rem">${ic('mouse-pointer-click')} Hover (or tap) any logo to reveal the live site and case-study links.</p>
  </div>
</section>
<section class="band fx-bg">
  <div class="band__bg" aria-hidden="true"></div>
  <div class="container" style="text-align:center;max-width:820px">
    <h2 style="color:#fff">Your project could be next.</h2>
    <p class="lead" style="color:var(--on-dark-2)">Join the organisations that trust EonTech Systems to build their digital future. Start with a free consultation.</p>
    <div class="btn-row" style="justify-content:center"><a class="btn btn--primary btn--lg" href="${u(ctx, 'contact.html#contact-form')}">Get a free quote${ic('arrow-right')}</a><button class="btn btn--ghost btn--lg" type="button" data-open-lead>${ic('calendar-check')}Book a consultation</button></div>
  </div>
</section>
${ui.ctaBand(ctx, { source: 'portfolio-cta' })}`;
  },
}];
