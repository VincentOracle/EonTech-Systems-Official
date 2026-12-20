const site = require('../data/site');
const abs = (p) => `${site.url}/${p}`;
const org = () => ({
  '@context': 'https://schema.org', '@type': ['Organization', 'ProfessionalService'], '@id': `${site.url}/#org`,
  name: site.name, url: site.url, logo: abs('img/logo-dark.png'), image: abs('img/og-default.png'),
  description: 'Web development, software, ERP/CRM, data & AI solutions for businesses in Nairobi, Kenya and across Africa.',
  telephone: site.phoneIntl, email: site.email, priceRange: '$$', foundingDate: String(site.founded),
  address: { '@type': 'PostalAddress', streetAddress: 'Kahawa Sukari', addressLocality: 'Nairobi', postalCode: site.postal, addressCountry: 'KE' },
  areaServed: ['Kenya', 'East Africa', 'Worldwide'],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '17:00' }],
  contactPoint: [{ '@type': 'ContactPoint', telephone: site.phoneIntl, contactType: 'sales', areaServed: 'KE', availableLanguage: ['English', 'Swahili'] }],
  sameAs: site.socials.filter((s) => !s.href.includes('wa.me')).map((s) => s.href),
});
const website = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en' });
const crumbs = (list) => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: list.map(([n, h], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: abs(h) })) });
const faq = (qa) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });
module.exports = { org, website, crumbs, faq, abs };
