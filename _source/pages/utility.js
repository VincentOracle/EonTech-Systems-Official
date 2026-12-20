const ui = require('../lib/ui');
const nav = require('../data/nav');
const { projects, services, u } = ui;
module.exports = [
{ file: 'sitemap.html', title: 'Sitemap | EonTech Systems', desc: 'All pages on the EonTech Systems website: services, portfolio case studies, company, resources and legal.',
  body(ctx) {
    const list = (arr) => `<ul>${arr.map(([l, h]) => `<li><a href="${u(ctx, h)}">${l}</a></li>`).join('')}</ul>`;
    return `${ui.pageHero(ctx, { eyebrow: 'Sitemap', title: 'Everything on one page', crumbs: [['Sitemap']] })}<section class="sec sec--white"><div class="container sitemap-cols">
<h2>Main</h2>${list([['Home', 'index.html'], ['About', 'about.html'], ['Services', 'service.html'], ['Portfolio', 'project.html'], ['Clients & Industries', 'clients.html'], ['Pricing', 'pricing.html'], ['Contact', 'contact.html']])}
<h2>Services</h2>${list(services.map((s) => [s.title, 'service.html#' + s.id]))}
<h2>Case studies</h2>${list(projects.map((p) => [p.name, `case-studies/${p.slug}.html`]))}
<h2>Company & resources</h2>${list([['Team', 'team.html'], ['Process', 'process.html'], ['Careers', 'careers_eontech.html'], ['Blog', 'blog.html'], ['FAQ', 'faq.html']])}
<h2>Legal</h2>${list(nav.footerLegal)}</div></section>`;
  } },
{ file: '404.html', title: 'Page not found | EonTech Systems', desc: 'The page you are looking for could not be found.', noindex: true,
  body(ctx) { return `<section class="phero fx-bg"><div class="phero__bg" aria-hidden="true"></div><div class="container err404"><b class="grad-text">404</b><h1 style="margin:0">This page took a wrong turn.</h1><p class="lead" style="margin:1rem auto">The page may have moved or no longer exists. Try one of these:</p><div class="btn-row" style="justify-content:center"><a class="btn btn--primary" href="${u(ctx, 'index.html')}">Go home</a><a class="btn btn--ghost" href="${u(ctx, 'project.html')}">See our work</a><a class="btn btn--ghost" href="${u(ctx, 'contact.html')}">Contact us</a></div></div></section>`; } },
];
