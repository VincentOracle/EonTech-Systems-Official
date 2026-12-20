const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { u } = ui;
const plans = [
  { n: 'Basic', m: 199, y: 149, d: 'Perfect for small businesses getting started with digital solutions.', f: [['5 website pages', 1], ['Responsive design', 1], ['Basic SEO setup', 1], ['2 email accounts', 1], ['5GB storage', 1], ['E-commerce functionality', 0], ['Premium support', 0]] },
  { n: 'Professional', m: 399, y: 299, hot: 1, d: 'Ideal for growing businesses needing advanced features.', f: [['15 website pages', 1], ['Mobile-first design', 1], ['Advanced SEO', 1], ['10 email accounts', 1], ['50GB storage', 1], ['Basic e-commerce', 1], ['Priority support & account manager', 1]] },
  { n: 'Enterprise', m: 599, y: 499, d: 'For large businesses requiring custom solutions and support.', f: [['Unlimited pages', 1], ['Custom UI/UX design', 1], ['Comprehensive SEO', 1], ['Unlimited email accounts', 1], ['200GB storage', 1], ['Advanced e-commerce', 1], ['24/7 premium support & account manager', 1]] },
];
const faqs = [
  ['What payment methods do you accept?', 'Major credit cards, PayPal, bank transfer and mobile money (M-Pesa for Kenyan customers), processed securely.'],
  ['Can I change plans later?', 'Yes. Upgrade or downgrade at any time — upgrades are prorated, downgrades take effect at your next billing cycle.'],
  ['Is there a long-term contract?', 'Hosting and maintenance plans are month-to-month with no long-term commitment. Custom development projects follow our contract-and-milestone process.'],
  ['Do you offer non-profit discounts?', 'Yes — contact us with documentation of your registered non-profit status for a custom quote.'],
];
module.exports = [{
  file: 'pricing.html',
  title: 'Pricing & Plans | Website, Hosting & Support Packages — EonTech Systems',
  desc: 'Transparent web and IT service plans from EonTech Systems — Basic, Professional and Enterprise — with a 30-day money-back guarantee. Custom projects quoted at a fixed price.',
  keywords: 'website pricing Kenya, web design cost Nairobi, IT service plans, hosting plans Kenya',
  schema: [S.crumbs([['Home', ''], ['Pricing', 'pricing.html']]), S.faq(faqs)],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    return `${ui.pageHero(ctx, { eyebrow: 'Pricing', title: 'Simple plans. <span class="grad-text">Serious value.</span>', lead: 'Choose the plan that fits today and scale when you’re ready. All plans include a 30-day money-back guarantee.', crumbs: [['Pricing']] })}
<section class="sec sec--weave"><div class="container" style="text-align:center">
  <div class="toggle" role="group" aria-label="Billing period"><button type="button" aria-pressed="true" data-bill="month">Monthly</button><button type="button" aria-pressed="false" data-bill="year">Annual · save 20%</button></div>
  <div class="grid g3" style="text-align:left;align-items:stretch">${plans.map((p, i) => `<div class="card price ${p.hot ? 'price--hot' : ''} reveal" style="--d:${i * 70}ms"><h3>${p.n}</h3><p>${p.d}</p><div class="price__amt">$<span data-m="${p.m}" data-y="${p.y}">${p.m}</span><small> /mo</small></div><small style="color:var(--muted)" data-bill-note>billed monthly</small>
  <ul>${p.f.map(([t, y]) => `<li class="${y ? '' : 'no'}">${ic(y ? 'circle-check' : 'x')}<span>${t}</span></li>`).join('')}</ul>
  <a class="btn ${p.hot ? 'btn--primary' : 'btn--outline'} btn--block" href="${u(ctx, 'contact.html?plan=' + p.n.toLowerCase() + '#contact-form')}">Choose ${p.n}${ic('arrow-right')}</a></div>`).join('')}</div>
  <p class="lead" style="margin-top:2rem">Need a custom ERP, mobile app or AI system? <a href="${u(ctx, 'contact.html#contact-form')}" style="color:var(--blue);text-decoration:underline">Request a fixed-price quote</a>.</p>
</div></section>
<section class="sec sec--white"><div class="container" style="max-width:860px">${ui.sectionHead('Pricing FAQ', 'Good to know')}<div class="acc">${faqs.map(([q, a]) => `<details class="reveal"><summary>${q}${ic('plus')}</summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div></div></section>
${ui.ctaBand(ctx, { source: 'pricing-cta' })}`;
  },
}];
