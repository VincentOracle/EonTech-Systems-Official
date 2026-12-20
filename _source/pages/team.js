const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { u } = ui;
const team = [
  { n: 'Vincent Were', r: 'Co-Founder & CEO', img: 'img/team/vincent.webp', b: 'Full-stack AI engineer and data analyst leading strategy, delivery and client partnerships.' },
  { n: 'Naveen Prajapati', r: 'CTO & Co-Founder', b: 'Leads technical architecture, engineering standards and product innovation.' },
  { n: 'Bernard Njeru', r: 'Data Scientist', b: 'Builds machine-learning models and data products that solve real-world problems.' },
  { n: 'Charles Ochieng', r: 'Software Engineer', b: 'Designs and ships robust web and mobile applications.' },
];
module.exports = [{
  file: 'team.html',
  title: 'Meet the EonTech Systems Team | Engineers, Designers & Data Experts',
  desc: 'Meet the people behind EonTech Systems — the engineers, data scientists and strategists building websites, software and AI solutions for clients across Kenya and beyond.',
  schema: [S.crumbs([['Home', ''], ['Team', 'team.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    return `${ui.pageHero(ctx, { eyebrow: 'Our team', title: 'The people behind <span class="grad-text">your project</span>', lead: 'A multidisciplinary team of engineers, designers and data specialists — passionate about building technology that works.', crumbs: [['Team']], actions: `<a class="btn btn--primary" href="${u(ctx, 'careers_eontech.html')}">Join the team${ic('arrow-right')}</a>` })}
<section class="sec sec--weave"><div class="container"><div class="grid g4">${team.map((m, i) => `<article class="card person reveal" style="--d:${i * 60}ms"><div class="person__img">${m.img ? `<img src="${ctx.root}${m.img}" alt="${m.n}, ${m.r}" width="320" height="320" loading="lazy">` : m.n.split(' ').map((x) => x[0]).join('')}</div><div class="person__b"><h3>${m.n}</h3><small>${m.r}</small><p style="margin-top:.6rem;font-size:.92rem">${m.b}</p></div></article>`).join('')}</div>
<p class="lead" style="text-align:center;margin-top:2rem;font-size:.95rem">Team photos can be swapped in <code>img/team/</code> — see the README.</p></div></section>
${ui.ctaBand(ctx, { title: 'Want to work with this team?', source: 'team-cta' })}`;
  },
}];
