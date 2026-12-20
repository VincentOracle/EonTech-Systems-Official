const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { u } = ui;
const steps = [
  ['Discovery & Consultation', '1–2 days', 'We start by understanding your business, goals, challenges and vision, so our solution fits your real needs.', ['Initial requirements document', 'Project scope outline', 'Preliminary timeline estimate', 'Budget range discussion']],
  ['Contract & Deposit', '1–14 days', 'We formalise the engagement with a detailed contract. A 50% deposit is required before development begins.', ['Detailed project contract', 'Terms & conditions agreement', '50% deposit payment', 'Kick-off confirmation']],
  ['Research & Planning', '3–5 days', 'We research your industry, competitors and audience, then produce a detailed plan and technical specification.', ['Market & competitor analysis', 'Technical requirements', 'Detailed timeline', 'Resource plan']],
  ['Design & Prototyping', '1–2 weeks', 'Wireframes, mock-ups and interactive prototypes — you see exactly how it will look and work before we build.', ['Wireframes & user flows', 'UI/UX mock-ups', 'Interactive prototype', 'Design system documentation']],
  ['Development', '4–12 weeks', 'Agile development with regular demos so feedback shapes the product as it grows.', ['Working software increments', 'Bi-weekly progress demos', 'Source-code documentation', 'API documentation (if applicable)']],
  ['Testing & QA', '1–2 weeks', 'Rigorous testing for bugs, security and performance, plus User Acceptance Testing with your team.', ['Test reports', 'Performance benchmarks', 'Security audit results', 'UAT sign-off']],
  ['Final Payment & Deployment', '3–5 days', 'After successful UAT the remaining 50% is due before deployment, data migration and handover with training.', ['Production deployment', 'Data migration (if needed)', 'User training', 'Complete handover']],
  ['Support & Maintenance', 'Ongoing', 'Our relationship doesn’t end at launch: 1 month free support, then optional maintenance at 5% of project cost per month.', ['1 month FREE support', 'Optional 5%/month maintenance', 'Security updates', 'Performance monitoring']],
];
module.exports = [{
  file: 'process.html',
  title: 'Our Software Development Process | Transparent, Agile & Proven — EonTech Systems',
  desc: 'See how EonTech Systems delivers projects: discovery, contract, planning, design, agile development, testing, deployment and support — with clear payment milestones.',
  keywords: 'software development process Kenya, agile development Nairobi, project delivery process, IT project management Kenya',
  schema: [S.crumbs([['Home', ''], ['Process', 'process.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const terms = [['file-check', 'Contract first', 'Signed scope, timeline and deliverables before work begins.'], ['badge-dollar-sign', '50% deposit', 'Required before any development starts.'], ['clipboard-check', 'User acceptance', 'You sign off UAT before final deployment.'], ['circle-check', '50% final payment', 'Due before deployment and handover.'], ['life-buoy', '1 month free support', 'Included in every project after launch.'], ['repeat', '5% / month maintenance', 'Optional ongoing support and updates.']];
    return `${ui.pageHero(ctx, { eyebrow: 'Transparent & proven', title: 'Our development <span class="grad-text">process</span>', lead: 'A structured, collaborative approach that keeps you informed at every stage — with clear payment terms and milestones.', crumbs: [['Process']], actions: `<a class="btn btn--primary" href="${u(ctx, 'contact.html#contact-form')}">Book a free consultation${ic('arrow-right')}</a>` })}
<section class="sec sec--weave"><div class="container">${ui.sectionHead('Terms at a glance', 'Clear commitments, no surprises')}<div class="grid g3">${terms.map(([i, t, d], k) => `<div class="card reveal" style="--d:${k * 50}ms"><span class="ic-box">${ic(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec sec--white"><div class="container" style="max-width:980px">${ui.sectionHead('8 steps', 'From first call to long-term support')}
<ol class="timeline">${steps.map(([t, d, p, del], i) => `<li class="reveal"><b>Step ${i + 1} · ${t}</b> <span class="chip" style="margin-left:.4rem">${ic('clock')}&nbsp;${d}</span><p>${p}</p><ul class="pts" style="margin:.8rem 0 0">${del.map((x) => `<li>${ic('circle-check')}<span>${x}</span></li>`).join('')}</ul></li>`).join('')}</ol></div></section>
<section class="sec sec--weave"><div class="container">${ui.sectionHead('Why it works', 'Built for quality and clarity')}<div class="grid g4">${[['clock', 'Transparent timelines', 'Know what to expect and when — no surprises.'], ['users', 'Collaborative', 'You’re involved at every stage.'], ['shield-check', 'Quality checkpoints', 'Multiple QA gates before launch.'], ['repeat', 'Agile & flexible', 'We adapt quickly as requirements evolve.']].map(([i, t, d]) => `<div class="card reveal"><span class="ic-box">${ic(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${ui.ctaBand(ctx, { source: 'process-cta' })}`;
  },
}];
