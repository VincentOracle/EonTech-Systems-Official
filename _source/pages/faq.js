const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const fs = require('fs'); const path = require('path');
const cats = JSON.parse(fs.readFileSync(path.join(__dirname, '../content/faq.json'), 'utf8'));
const extra = [{ title: 'Process & Support', items: [['How long does a project take?', '<p>Business websites typically take 2–4 weeks; e-commerce and web applications 4–12 weeks depending on scope and integrations. You receive a timeline in your proposal.</p>'], ['What support do you offer after launch?', '<p>Every project includes one month of free support. Optional maintenance is available at 5% of project cost per month.</p>'], ['How do payments work?', '<p>A 50% deposit starts the project and the remaining 50% is due after UAT sign-off, before deployment.</p>']] }];
const all = cats.concat(extra);
module.exports = [{
  file: 'faq.html',
  title: 'FAQs | Services, Pricing, Process & Technology — EonTech Systems',
  desc: 'Answers to common questions about EonTech Systems’ services, pricing, payments, project timelines, technology stack and support.',
  schema: [S.crumbs([['Home', ''], ['FAQ', 'faq.html']]), S.faq(all.flatMap((c) => c.items))],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    return `${ui.pageHero(ctx, { eyebrow: 'Help centre', title: 'Frequently asked <span class="grad-text">questions</span>', lead: 'Find answers about our services, pricing, process and technology.', crumbs: [['FAQ']] })}
<section class="sec sec--weave"><div class="container" style="max-width:900px">
  <div class="pf-search" style="max-width:none">${ic('search')}<input id="faqSearch" type="search" placeholder="Search FAQs…" aria-label="Search FAQs"></div>
  <p class="pf-empty" id="faqEmpty" hidden>No results. <a href="${ui.u(ctx, 'contact.html')}" style="color:var(--blue);text-decoration:underline">Contact our team</a>.</p>
  ${all.map((c) => `<div class="faq-group acc" style="margin-bottom:2rem"><h2 style="font-size:1.4rem">${c.title}</h2>${c.items.map(([q, a]) => `<details><summary>${q}${ic('plus')}</summary><div class="ans">${a}</div></details>`).join('')}</div>`).join('')}
</div></section>
${ui.ctaBand(ctx, { title: 'Still have questions?', text: 'Our team is ready to help with specific requirements.', source: 'faq-cta' })}`;
  },
}];
