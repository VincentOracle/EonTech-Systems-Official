const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { projects, industries, u, esc, wa, site } = ui;

module.exports = projects.map((p, idx) => {
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  const related = projects.filter((x) => x.industry === p.industry && x.slug !== p.slug).concat(projects.filter((x) => x.industry !== p.industry && x.slug !== p.slug)).slice(0, 3);
  const allVerified = p.stats.every((s) => s.verified);
  return {
    file: `case-studies/${p.slug}.html`,
    title: `${p.name} Case Study | ${p.industryLabel} Project`,
    desc: `How EonTech Systems built ${p.name}: ${p.short} Read the problem, our solution and the measurable impact — then start your own project.`,
    ogType: 'article',
    schema: [S.crumbs([['Home', ''], ['Portfolio', 'project.html'], [p.name, `case-studies/${p.slug}.html`]]),
      { '@context': 'https://schema.org', '@type': 'CreativeWork', name: `${p.name} — case study`, url: S.abs(`case-studies/${p.slug}.html`), description: p.overview, about: p.industryLabel, creator: { '@id': `${site.url}/#org` }, sameAs: p.url, keywords: p.tech.join(', ') }],
    body(ctx) {
      const ic = (n, c) => icon(ctx, n, c);
      const base = ctx.root;
      const hero = ui.pageHero(ctx, {
        crumbs: [['Portfolio', 'project.html'], [p.name]],
        title: p.name,
        lead: p.tagline,
        extra: `<div class="chips" style="margin-top:1.4rem">${p.tech.map((t) => `<span class="chip">${esc(t)}</span>`).join('')}</div>`,
        actions: `<a class="btn btn--primary btn--lg" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.kind === 'github' ? ic('brand:github') : ic('external-link')}${p.urlLabel}</a><a class="btn btn--ghost btn--lg" href="${u(ctx, 'contact.html?project=' + p.slug + '#contact-form')}">Start a similar project${ic('arrow-right')}</a>`,
      }).replace('<h1 class="phero__title">', `<div class="cs-hero__brand"><img class="cs-hero__logo" src="${base}${p.logo}" alt="${esc(p.name)} logo" width="84" height="84"><span class="chip" style="background:rgba(255,255,255,.08);color:#fff;border-color:var(--line-d)">${p.industryLabel}</span></div><h1 class="phero__title">`);

      const gallery = `<div class="gallery">${p.shots.map((s, i) => `<figure class="${i === 0 ? 'g-main' : ''}"><a class="shot" href="${base}${s.src}" data-lightbox data-cap="${esc(s.cap)}"><img src="${base}${s.src}" alt="${esc(p.name)} — ${esc(s.cap)}" width="960" height="600" loading="${i === 0 ? 'eager' : 'lazy'}" decoding="async"><span class="zoom">${ic('maximize-2')}</span></a><figcaption>${s.cap}</figcaption></figure>`).join('')}</div>`;

      const preview = `<div class="preview">
  <div class="preview__bar"><i></i><i></i><i></i><span class="preview__url">${esc(p.url)}</span><a class="btn btn--light btn--sm" style="background:var(--blue);color:#fff;border-color:var(--blue)" href="${p.url}" target="_blank" rel="noopener noreferrer">Open${ic('external-link')}</a></div>
  <div class="preview__body"><img src="${base}${p.shots[0].src}" alt="" aria-hidden="true" width="960" height="600" loading="lazy">
    <div class="preview__ctas"><p>${p.kind === 'github' ? 'Explore the source code and documentation on GitHub.' : 'See it running for real — load an interactive preview here or open the live site.'}</p>
      <div class="btn-row" style="margin:0;justify-content:center">${p.kind === 'github' ? '' : `<button class="btn btn--primary" type="button" data-load-preview data-src="${p.url}">${ic('play')}Load live preview</button>`}<a class="btn btn--light" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.kind === 'github' ? ic('brand:github') : ic('external-link')}${p.urlLabel}</a></div></div></div>
  <p class="preview__note" hidden style="padding:.7rem 1rem;margin:0;font-size:.84rem;color:var(--muted)">Preview blank? Some sites block embedding — <a href="${p.url}" target="_blank" rel="noopener noreferrer" style="color:var(--blue);text-decoration:underline">open the live site in a new tab</a>.</p>
</div>`;

      const testimonial = p.testimonial ? `<div class="cs-block"><figure class="card quote" style="margin:0">${ic('quote')}<p>“${p.testimonial.q}”</p><cite><b>${p.testimonial.by}</b><small>${p.testimonial.role}</small></cite></figure></div>` : '';

      return `${hero}
<section class="sec sec--white">
  <div class="container cs-layout">
    <article>
      <div class="cs-block reveal"><h2>${ic('file-text')}Overview</h2><p>${p.overview}</p></div>
      <div class="cs-block reveal"><h2>${ic('target')}The problem & gap</h2><div class="cs-gap"><p style="margin:0">${p.problem}</p></div></div>
      <div class="cs-block reveal"><h2>${ic('lightbulb')}Our solution</h2><div class="cs-sol"><p style="margin:0">${p.solution}</p></div>
        <ul class="feat-list">${p.features.map((f) => `<li>${ic('circle-check')}<span>${f}</span></li>`).join('')}</ul></div>
      <div class="cs-block reveal"><h2>${ic('trending-up')}Impact & results</h2>
        <div class="impact">${p.stats.map((s) => `<div class="impact__c"><b>${esc(s.v)}</b><small>${esc(s.l)}</small></div>`).join('')}</div></div>
      <div class="cs-block reveal"><h2>${ic('image')}Design & interface gallery</h2><p>Frontend design, responsive layouts and dashboard views from the build. Click any image to enlarge.</p>${gallery}</div>
      <div class="cs-block reveal"><h2>${ic('monitor')}Live site preview</h2>${preview}</div>
      ${testimonial}
      <div class="card card--dark reveal" style="background:linear-gradient(135deg,var(--blue),var(--navy-900));padding:2.2rem">
        <p class="eyebrow" style="color:var(--green)">Like what you see?</p>
        <h2 style="color:#fff;font-size:1.9rem">Let’s build your version of ${esc(p.name)}.</h2>
        <p style="color:var(--on-dark-2)">Tell us your goals — you’ll get a clear plan, timeline and fixed-price quote within 24 hours.</p>
        <div class="btn-row"><a class="btn btn--primary btn--lg" href="${u(ctx, 'contact.html?project=' + p.slug + '#contact-form')}">Get my free quote${ic('arrow-right')}</a><a class="btn btn--wa btn--lg" href="${wa(`Hello EonTech, I saw the ${p.name} case study and want something similar.`)}" target="_blank" rel="noopener">${ic('brand:whatsapp')}WhatsApp us</a></div>
      </div>
    </article>
    <aside class="cs-side" aria-label="Project summary">
      <div class="cs-meta"><dl>
        <div><dt>Client</dt><dd>${esc(p.name)}</dd></div>
        <div><dt>Industry</dt><dd>${p.industryLabel}</dd></div>
        <div><dt>What we delivered</dt><dd>${p.services.join(' · ')}</dd></div>
        <div><dt>Technology</dt><dd>${p.tech.join(', ')}</dd></div>
        <div><dt>${p.kind === 'github' ? 'Repository' : 'Live site'}</dt><dd><a href="${p.url}" target="_blank" rel="noopener noreferrer" style="color:var(--blue);word-break:break-all">${esc(p.host)}${p.kind === 'github' ? ' ↗' : ' ↗'}</a></dd></div>
      </dl>
      <a class="btn btn--primary btn--block" href="${p.url}" target="_blank" rel="noopener noreferrer">${p.kind === 'github' ? ic('brand:github') : ic('external-link')}${p.urlLabel}</a>
      <button class="btn btn--outline btn--block" type="button" data-open-lead style="margin-top:.7rem">${ic('calendar-check')}Book a free consultation</button></div>
      <div class="cs-meta" style="background:linear-gradient(160deg,var(--navy-800),var(--navy-900));color:#fff;border-color:var(--line-d)"><p class="eyebrow" style="color:var(--green)">Need this?</p><h3 style="color:#fff;margin-bottom:.4rem">Talk to a specialist</h3><p style="color:var(--on-dark-2);font-size:.92rem">Free 30-minute call. No obligation.</p><a class="btn btn--light btn--block" href="tel:${site.phoneIntl}">${ic('phone')}${site.phone}</a></div>
    </aside>
  </div>
</section>
<section class="sec sec--weave">
  <div class="container">
    <div class="cs-next reveal">
      <a href="${u(ctx, `case-studies/${prev.slug}.html`)}"><img src="${base}${prev.logo}" alt="" width="56" height="56" loading="lazy"><span><small>Previous project</small><b>${esc(prev.name)}</b></span></a>
      <a href="${u(ctx, `case-studies/${next.slug}.html`)}"><img src="${base}${next.logo}" alt="" width="56" height="56" loading="lazy"><span><small>Next project</small><b>${esc(next.name)}</b></span><span class="nx">${ic('arrow-right')}</span></a>
    </div>
    <div style="margin-top:4rem">${ui.sectionHead('More work', 'Related projects', '', true)}<div class="tiles">${related.map((r, i) => ui.projectTile(ctx, r, { delay: i * 70 })).join('')}</div>
    <div class="btn-row" style="justify-content:center"><a class="btn btn--outline" href="${u(ctx, 'project.html')}">All projects${ic('arrow-right')}</a></div></div>
  </div>
</section>
${ui.ctaBand(ctx, { title: `Ready for results like ${esc(p.name)}?`, source: `case-${p.slug}` })}`;
    },
  };
});
