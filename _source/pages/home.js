const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, industries, services, site, u, esc, wa } = ui;

const faqs = [
  ['How much does a website or system cost?', 'Every project is quoted at a fixed price after a free discovery call. Business websites start from our Basic plan and custom systems (ERP, CRM, portals, AI) are scoped to your goals — you always know the cost before we begin.'],
  ['How long does a project take?', 'A professional business website typically takes 2–4 weeks. E-commerce stores and web applications take 4–12 weeks depending on features and integrations. You get a clear timeline in your proposal.'],
  ['Do you integrate M-Pesa and local payment systems?', 'Yes. We integrate M-Pesa (Daraja / STK Push), card payments, PayPal and Stripe, as well as SMS, WhatsApp and accounting systems.'],
  ['Do you offer support after launch?', 'Every project includes one month of free post-launch support. After that you can choose an optional maintenance plan for updates, security, backups and performance monitoring.'],
];

module.exports = [{
  file: 'index.html',
  title: 'EonTech Systems | Web Development, Software, ERP & AI Solutions in Nairobi, Kenya',
  desc: 'EonTech Systems builds fast, SEO-optimised websites, e-commerce, ERP/CRM systems, mobile apps and AI solutions for businesses in Nairobi, Kenya and beyond. Get a free quote.',
  keywords: 'web development Nairobi, software company Kenya, ERP systems Kenya, mobile app development Kenya, AI solutions Kenya, IT services Nairobi, EonTech Systems',
  schema: [S.org(), S.website(), S.faq(faqs)],
  bodyClass: 'home',
  body(ctx) {
    const ic = (n, c) => icon(ctx, n, c);
    const slides = ['nia-systems', 'thinkdoctors-assessments', 'gilex-scrubs-and-wears', 'dataupskill', 'disam-cleaning-and-pest-control'].map((s) => projects.find((p) => p.slug === s));
    const loop = projects.concat(projects).map((p) => `<a href="${u(ctx, `case-studies/${p.slug}.html`)}" tabindex="-1" aria-label="${esc(p.name)} case study"><img src="${ctx.root}${p.logo}" alt="${esc(p.name)}" width="130" height="60" loading="lazy"></a>`).join('');
    const feat = ['nia-systems', 'thinkdoctors-assessments', 'gilex-scrubs-and-wears', 'dataupskill', 'incad', 'lajed-interiors'].map((s, i) => ui.projectTile(ctx, projects.find((p) => p.slug === s), { delay: i * 70 })).join('');
    const svcCards = ['web-dev', 'erp', 'data-ai', 'ui-ux', 'advertising', 'cloud'].map((id, i) => { const s = services.find((x) => x.id === id); return `<a class="card card--svc reveal" style="--d:${i * 60}ms" href="${u(ctx, 'service.html#' + s.id)}"><span class="ic-box">${ic(s.icon)}</span><h3>${s.title}</h3><p>${s.short}</p><span class="more">Learn more${ic('arrow-right')}</span></a>`; }).join('');
    const ind = industries.map((i) => `<a class="ind reveal" href="${u(ctx, 'project.html?industry=' + i.key)}">${ic(i.icon)}<span>${i.label}<small>${projects.filter((p) => p.industry === i.key).length} project${projects.filter((p) => p.industry === i.key).length > 1 ? 's' : ''}</small></span></a>`).join('');
    const tm = projects.filter((p) => p.testimonial).map((p) => `<figure class="card quote reveal">${ic('quote')}<p>“${p.testimonial.q}”</p><cite><b>${p.testimonial.by}</b><small>${p.testimonial.role}</small></cite><a class="more" href="${u(ctx, `case-studies/${p.slug}.html`)}" style="color:var(--blue);font-weight:600;display:inline-flex;gap:.4em;margin-top:1rem">Read the case study${ic('arrow-right')}</a></figure>`).join('');

    return `
<section class="hero fx-bg">
  <div class="hero__bg" aria-hidden="true"></div><canvas id="netCanvas" aria-hidden="true"></canvas>
  <div class="container hero__in">
    <div class="hero__copy">
      <p class="eyebrow"><span class="pulse-dot"></span>Nairobi · Software · Data · AI</p>
      <h1>We build digital systems that <span class="grad-text">grow your business.</span></h1>
      <p class="hero__lead">EonTech Systems designs and engineers high-performance websites, e-commerce, ERP/CRM platforms, mobile apps and AI solutions — built to win customers, automate work and scale with you.</p>
      <div class="btn-row">
        <a class="btn btn--primary btn--lg" href="${u(ctx, 'contact.html#contact-form')}">Get a Free Quote${ic('arrow-right')}</a>
        <a class="btn btn--ghost btn--lg" href="${u(ctx, 'project.html')}">${ic('layout-grid')}View Our Work</a>
      </div>
      <div class="hero__badges"><span>${ic('circle-check')}Fixed-price quotes</span><span>${ic('circle-check')}M-Pesa & API integrations</span><span>${ic('circle-check')}1 month free support</span></div>
      <div class="hero__stats">
        <div><b data-count="${projects.length}+">${projects.length}+</b><small>Featured projects</small></div>
        <div><b data-count="${industries.length}">${industries.length}</b><small>Industries served</small></div>
        <div><b data-years-since="${site.founded}">4</b><small>Years of delivery</small></div>
        <div><b>24h</b><small>Quote turnaround</small></div>
      </div>
    </div>
    <div class="showcase glass reveal" id="showcase" aria-roledescription="carousel" aria-label="Featured projects">
      <div class="showcase__bar" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="showcase__stage">
        ${slides.map((p) => `<a class="slide" style="--accent:${p.accent}" href="${u(ctx, `case-studies/${p.slug}.html`)}"><img class="slide__logo" src="${ctx.root}${p.logo}" alt="${esc(p.name)} logo" width="320" height="200"><div class="slide__row"><div class="slide__meta"><b>${esc(p.name)}</b><small>${p.industryLabel}</small></div><span class="btn btn--light btn--sm">Case study${ic('arrow-right')}</span></div></a>`).join('')}
      </div>
      <div class="showcase__dots" role="tablist" aria-label="Choose project">${slides.map((p, i) => `<button type="button" role="tab" aria-label="Show ${esc(p.name)}" aria-selected="${i === 0}"></button>`).join('')}</div>
      <div class="float-chip glass float-chip--a">${ic('rocket')}Launched & Live Projects</div>
      <div class="float-chip glass float-chip--b">${ic('shield-check')}Secure & scalable</div>
    </div>
  </div>
</section>

<section class="marquee" aria-label="Our clients and projects">
  <p class="marquee__label">Trusted by organisations across health, education, retail, policy & more</p>
  <div class="marquee__track">${loop}</div>
</section>

<section class="sec sec--weave">
  <div class="container">
    ${ui.sectionHead('What we do', 'Everything you need to <span class="grad-text">build, grow and run</span> digitally', 'From first idea to a live, measurable system — one accountable team for design, engineering, data and support.')}
    <div class="grid g3">${svcCards}</div>
    <div class="btn-row" style="justify-content:center"><a class="btn btn--outline" href="${u(ctx, 'service.html')}">Explore all ${services.length} services${ic('arrow-right')}</a></div>
  </div>
</section>

<section class="sec sec--white">
  <div class="container split">
    <div class="media reveal"><img src="${ctx.root}img/about-1.webp" alt="EonTech Systems team collaborating on a software project" width="880" height="450" loading="lazy"></div>
    <div class="reveal">
      <p class="eyebrow">Why EonTech</p>
      <h2>A technology partner that’s accountable for <span class="grad-text">your results</span></h2>
      <p class="lead">We combine product thinking, clean engineering and honest communication so your project ships on time, performs fast and pays for itself.</p>
      <ul class="pts" style="grid-template-columns:1fr">
        <li>${ic('zap')}<span><b>Fast & SEO-first.</b> Lightweight builds that score well on Core Web Vitals and rank for the searches your customers make.</span></li>
        <li>${ic('smartphone')}<span><b>Built for Kenya & beyond.</b> Mobile-first, M-Pesa-ready, Swahili/English support and global-standard security.</span></li>
        <li>${ic('workflow')}<span><b>Transparent process.</b> Contract, milestones, weekly demos — you always know what’s happening and what it costs.</span></li>
        <li>${ic('life-buoy')}<span><b>Support that stays.</b> One month free after launch, then optional maintenance from 5% of project cost per month.</span></li>
      </ul>
      <div class="btn-row"><a class="btn btn--primary" href="${u(ctx, 'about.html')}">About EonTech${ic('arrow-right')}</a><a class="btn btn--outline" href="${u(ctx, 'process.html')}">See our process</a></div>
    </div>
  </div>
</section>

<section class="sec sec--weave">
  <div class="container">
    ${ui.sectionHead('Selected work', 'Real systems. <span class="grad-text">Real outcomes.</span>', 'Hover any project to open its live site or read the full case study — problem, solution and measurable impact.')}
    <div class="tiles">${feat}</div>
    <div class="btn-row" style="justify-content:center"><a class="btn btn--primary btn--lg" href="${u(ctx, 'project.html')}">View all ${projects.length} projects${ic('arrow-right')}</a></div>
  </div>
</section>

<section class="band fx-bg">
  <div class="band__bg" aria-hidden="true"></div>
  <div class="container stat-row">
    <div class="stat reveal"><b data-count="${projects.length}+">${projects.length}+</b><small>Projects showcased</small></div>
    <div class="stat reveal"><b data-count="${industries.length}">${industries.length}</b><small>Industries served</small></div>
    <div class="stat reveal"><b data-count="10,000+">10,000+</b><small>Assessments on one client platform</small></div>
    <div class="stat reveal"><b data-count="35+">35+</b><small>Countries reached by a client we serve</small></div>
  </div>
</section>

<section class="sec sec--white">
  <div class="container">
    ${ui.sectionHead('How we work', 'From idea to launch in <span class="grad-text">four clear steps</span>', 'A proven, transparent process that keeps you informed and in control.')}
    <div class="steps">
      <div class="step reveal"><h3>We understand your business</h3><p>Discovery call and workshops to map your goals, users and pain points.</p></div>
      <div class="step reveal" style="--d:70ms"><h3>We design your solution</h3><p>Wireframes and interactive prototypes — you see it before we build it.</p></div>
      <div class="step reveal" style="--d:140ms"><h3>We build & integrate</h3><p>Agile development with weekly demos, M-Pesa and system integrations.</p></div>
      <div class="step reveal" style="--d:210ms"><h3>We launch, train & support</h3><p>Go-live, hands-on training and one month of free support.</p></div>
    </div>
  </div>
</section>

<section class="sec sec--weave">
  <div class="container">
    ${ui.sectionHead('Industries', 'Experience across <span class="grad-text">every sector</span>', 'Pick an industry to see the projects we’ve delivered for it.')}
    <div class="ind-grid">${ind}</div>
  </div>
</section>

<section class="sec sec--white">
  <div class="container">
    ${ui.sectionHead('Client feedback', 'What our clients say')}
    <div class="grid g2">${tm}</div>
  </div>
</section>

<section class="sec sec--weave">
  <div class="container" style="max-width:900px">
    ${ui.sectionHead('FAQ', 'Questions, answered')}
    <div class="acc">${faqs.map(([q, a]) => `<details class="reveal"><summary>${q}${ic('plus')}</summary><div class="ans"><p>${a}</p></div></details>`).join('')}</div>
    <p style="text-align:center;margin-top:1.5rem"><a class="more" style="color:var(--blue);font-weight:600" href="${u(ctx, 'faq.html')}">See all FAQs →</a></p>
  </div>
</section>

${ui.ctaBand(ctx, { source: 'home-cta' })}`;
  },
}];
