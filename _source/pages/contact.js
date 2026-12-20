const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { site, wa, u } = ui;
module.exports = [{
  file: 'contact.html',
  title: 'Contact EonTech Systems | Get a Free Quote — Nairobi, Kenya',
  desc: 'Contact EonTech Systems in Nairobi for a free consultation and fixed-price quote. Call +254 768 653509, WhatsApp or send a message — we reply within 24 hours.',
  keywords: 'contact EonTech Systems, web developer Nairobi contact, software company Nairobi phone',
  schema: [S.crumbs([['Home', ''], ['Contact', 'contact.html']]), { '@context': 'https://schema.org', '@type': 'ContactPage', url: S.abs('contact.html'), about: { '@id': `${site.url}/#org` } }],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    return `${ui.pageHero(ctx, { eyebrow: 'Contact', title: 'Let’s talk about <span class="grad-text">your project</span>', lead: 'Tell us what you’re building. We reply within 24 hours with next steps and a no-obligation quote.', crumbs: [['Contact']] })}
<section class="sec sec--dark fx-bg" id="contact-form"><div class="cta-band__bg" aria-hidden="true" style="--bg-ov:linear-gradient(180deg,rgba(8,18,48,.8),rgba(4,10,28,.95))"></div><div class="container contact-grid">
  <div class="glass reveal" style="padding:2rem"><h2 style="font-size:1.8rem">Send us a message</h2>${ui.leadForm(ctx, { source: 'contact-page', submit: 'Send message' })}</div>
  <div class="reveal"><div class="glass" style="padding:1.6rem">
    <div class="info-card">${ic('map-pin')}<div><b>Visit us</b><span>${site.address}<br>${site.postal}</span></div></div>
    <div class="info-card">${ic('phone')}<div><b>Call</b><a href="tel:${site.phoneIntl}">${site.phone}</a><br><a href="tel:+919694758234">${site.phone2}</a></div></div>
    <div class="info-card">${ic('mail')}<div><b>Email</b><a href="mailto:${site.email}">${site.email}</a><br><a href="mailto:${site.supportEmail}">${site.supportEmail}</a></div></div>
    <div class="info-card">${ic('clock')}<div><b>Working hours</b><span>${site.hours}</span></div></div>
    <a class="btn btn--wa btn--block" style="margin-top:1rem" href="${wa('Hello EonTech Systems, I would like to discuss a project.')}" target="_blank" rel="noopener">${ic('brand:whatsapp')}Chat on WhatsApp</a>
  </div></div>
</div></section>
<section class="sec sec--white"><div class="container"><div class="map"><iframe title="EonTech Systems location — Kahawa Sukari, Nairobi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Kahawa+Sukari,+Nairobi,+Kenya&output=embed"></iframe></div></div></section>
<script>(function(){try{var q=new URLSearchParams(location.search),f=document.querySelector('[data-lead-form]');if(!f)return;var s=q.get('service'),p=q.get('project'),pl=q.get('plan'),m=f.querySelector('[name=message]');if(m&&(p||pl))m.value=p?'I saw your '+p.replace(/-/g,' ')+' case study and would like something similar.':'I am interested in the '+pl+' plan.';}catch(e){}})();</script>`;
  },
}];
