// Mega-menu + footer navigation. `icon` names are Lucide icons (or "brand:*").
const services = require('./services');
const { projects, industries } = require('./projects');

const featured = ['nia-systems', 'thinkdoctors-assessments', 'gilex-scrubs-and-wears'].map((s) => projects.find((p) => p.slug === s));

module.exports = {
  main: [
    { label: 'Home', href: 'index.html' },
    {
      label: 'Company', key: 'company', href: 'about.html',
      cols: [
        { title: 'Who we are', links: [
          { label: 'About EonTech', href: 'about.html', icon: 'building-2', desc: 'Our story, mission and values' },
          { label: 'Our Team', href: 'team.html', icon: 'users', desc: 'The people behind your projects' },
          { label: 'Clients & Industries', href: 'clients.html', icon: 'handshake', desc: 'Who we work with' },
          { label: 'Careers', href: 'careers_eontech.html', icon: 'briefcase-business', desc: 'Join our growing team' },
        ] },
        { title: 'How we work', links: [
          { label: 'Development Process', href: 'process.html', icon: 'workflow', desc: 'From discovery to launch' },
          { label: 'Pricing & Plans', href: 'pricing.html', icon: 'badge-dollar-sign', desc: 'Transparent packages' },
          { label: 'FAQs', href: 'faq.html', icon: 'circle-help', desc: 'Answers before you ask' },
          { label: 'Insights & Blog', href: 'blog.html', icon: 'newspaper', desc: 'Guides for growing businesses' },
        ] },
      ],
      promo: { title: 'Let’s build something remarkable', text: 'Book a free 30-minute consultation with our team.', cta: 'Book consultation', href: 'contact.html#contact-form', icon: 'calendar-check' },
    },
    {
      label: 'Services', key: 'services', href: 'service.html', wide: true,
      cols: [
        { title: 'Build & design', links: services.slice(0, 3).map((s) => ({ label: s.title, href: `service.html#${s.id}`, icon: s.icon, desc: s.short })) },
        { title: 'Grow & support', links: services.slice(3, 6).map((s) => ({ label: s.title, href: `service.html#${s.id}`, icon: s.icon, desc: s.short })) },
        { title: 'Scale & secure', links: services.slice(6).map((s) => ({ label: s.title, href: `service.html#${s.id}`, icon: s.icon, desc: s.short })) },
      ],
      promo: { title: 'Not sure what you need?', text: 'Tell us your goal — we’ll recommend the right solution and a clear quote.', cta: 'Get a free quote', href: 'contact.html#contact-form', icon: 'sparkles' },
    },
    {
      label: 'Portfolio', key: 'portfolio', href: 'project.html', wide: true,
      cols: [
        { title: 'By industry', links: industries.map((i) => ({ label: i.label, href: `project.html?industry=${i.key}`, icon: i.icon })) },
      ],
      featured: { title: 'Featured case studies', items: featured.map((p) => ({ label: p.name, href: `case-studies/${p.slug}.html`, sub: p.industryLabel, logo: p.logo })) },
      promo: { title: `${projects.length} projects across ${industries.length} industries`, text: 'See the problems we solved, the systems we built and the results they delivered.', cta: 'View all projects', href: 'project.html', icon: 'layout-grid' },
    },
    { label: 'Pricing', href: 'pricing.html' },
    { label: 'Contact', href: 'contact.html' },
  ],
  footerCompany: [
    ['About Us', 'about.html'], ['Our Team', 'team.html'], ['Clients & Industries', 'clients.html'], ['Development Process', 'process.html'],
    ['Careers', 'careers_eontech.html'], ['Insights & Blog', 'blog.html'], ['FAQs', 'faq.html'], ['Pricing & Plans', 'pricing.html'],
  ],
  footerLegal: [['Privacy Policy', 'privacy-policy.html'], ['Terms of Service', 'terms.html'], ['Cookies Policy', 'cookies-policy.html'], ['Sitemap', 'sitemap.html']],
};
