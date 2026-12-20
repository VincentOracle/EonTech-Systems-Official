// ─────────────────────────────────────────────────────────────
//  PORTFOLIO DATA — one object per project. Edit text / stats / links here, then rebuild.
//  • `stats` marked verified:true come from figures already published on the legacy EonTech site.
//    Others are delivery highlights — replace with client-verified metrics when you have them.
//  • Images: drop real files into img/projects/<slug>/ (logo.png|png|webp, shot-1…shot-4) and
//    change `logoExt` / `shotExt` below (default is the generated .svg placeholder).
// ─────────────────────────────────────────────────────────────
const industries = [
  { key: 'tech', label: 'AI & Software', icon: 'brain-circuit' },
  { key: 'health', label: 'Health & Wellness', icon: 'heart-pulse' },
  { key: 'ecom', label: 'E-commerce & Retail', icon: 'shopping-bag' },
  { key: 'edu', label: 'Education & Training', icon: 'graduation-cap' },
  { key: 'policy', label: 'Policy & Non-profit', icon: 'landmark' },
  { key: 'trades', label: 'Services, Trades & Auto', icon: 'wrench' },
  { key: 'design', label: 'Design & Interiors', icon: 'armchair' },
];

const shotCaps = ['Homepage — frontend design', 'Mobile-first responsive layout', 'Inner page / feature screen', 'Dashboard & admin view'];

const projects = [
  {
    slug: 'nia-systems', name: 'NIA Systems', industry: 'tech', accent: '#2f6bff', initials: 'NIA',
    url: 'https://www.niasystems.co.ke/',
    short: 'AI, software, data and systems-thinking agency site.',
    tagline: 'Intelligent systems for real-world problems.',
    services: ['Brand-led website', 'UI/UX design', 'SEO', 'Lead-generation funnel'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify / cPanel'],
    overview: 'NIA Systems builds intelligent systems for real-world problems — combining AI, software, data and systems thinking to help organisations solve complex problems, improve how they operate and make better decisions.',
    problem: 'A technology consultancy selling complex, abstract services needs to look credible in seconds. Their previous presence did not communicate what they do, who they do it for, or why a decision-maker should book a conversation.',
    solution: 'We designed a confident, technology-forward website that explains services in plain language, groups them by outcome, and puts a clear “talk to us” path on every screen. Navigation was restructured around services, industries and approach, with fast pages and SEO-ready content.',
    features: ['Outcome-led service architecture', 'Mega-menu navigation with clear user journeys', 'Conversion-focused calls to action on every page', 'Optimised Core Web Vitals and on-page SEO', 'Fully responsive across phones, tablets and desktops'],
    stats: [{ v: '100%', l: 'Mobile responsive', verified: false }, { v: '< 2s', l: 'Target load time', verified: false }, { v: '3', l: 'Clear conversion paths', verified: false }, { v: 'SEO', l: 'Structured-data ready', verified: false }],
  },
  {
    slug: 'therapy-with-sonjia', name: 'Therapy with Sonjia', industry: 'health', accent: '#7bbf9a', initials: 'TS',
    url: 'https://therapywithsonjia.netlify.app/',
    short: 'Compassionate therapy practice — individual, group and training.',
    tagline: 'A calm, trustworthy home for individual and group therapy.',
    services: ['Website design', 'Booking-ready contact flow', 'UI/UX', 'SEO'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    overview: 'Therapy with Sonjia offers a compassionate space to explore experiences, reconnect with yourself and begin creating a life that feels as fulfilling as it looks — through individual therapy, group therapy and training.',
    problem: 'Choosing a therapist is deeply personal. Prospective clients need to feel safe, understood and unhurried — yet many practice websites feel clinical, cluttered or hard to act on at the moment someone is ready to reach out.',
    solution: 'We created a warm, uncluttered experience with soft colour, generous spacing and reassuring language. Services are explained simply, and a low-pressure enquiry path lets visitors take the first step privately, on any device.',
    features: ['Calm, trauma-aware visual language', 'Clear service pages: individual, group, training', 'Low-friction enquiry and booking route', 'Accessible typography and contrast', 'Fast, mobile-first performance'],
    stats: [{ v: '3', l: 'Service lines presented clearly', verified: false }, { v: '1-tap', l: 'Enquiry on mobile', verified: false }, { v: 'AA', l: 'Accessibility-minded contrast', verified: false }, { v: '100%', l: 'Mobile responsive', verified: false }],
  },
  {
    slug: 'stylon-official', name: 'Stylon Official', industry: 'ecom', accent: '#ff5d8f', initials: 'ST',
    url: 'https://stylonofficialke.netlify.app/',
    short: 'Multi-category online store: fashion, beauty, tech & lifestyle.',
    tagline: 'Shop smart. Live stylish.',
    services: ['E-commerce storefront', 'Product catalogue UX', 'Cart & checkout flow', 'SEO'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    overview: 'Stylon Official is an e-commerce destination to “Shop Smart. Live Stylish.” — bringing fashion, beauty, tech and lifestyle products together in a single, easy-to-browse store.',
    problem: 'A multi-category store can overwhelm shoppers. Without clear categories, fast search and a trustworthy checkout, visitors browse once and leave — especially on mobile, where most Kenyan shoppers buy.',
    solution: 'We built a clean, image-first storefront with category navigation, quick filtering and a streamlined cart. Product cards, promotions and trust cues were designed for thumb-friendly shopping and fast load on mobile data.',
    features: ['Category-led navigation across 4+ verticals', 'Image-first product cards with quick view', 'Streamlined cart and checkout journey', 'Promotional banners and featured collections', 'Mobile-first, lightweight pages'],
    stats: [{ v: '4+', l: 'Product categories', verified: false }, { v: '24/7', l: 'Always-open storefront', verified: false }, { v: '100%', l: 'Mobile responsive', verified: false }, { v: '< 2s', l: 'Target load time', verified: false }],
  },
  {
    slug: 'ethics-and-integrity', name: 'Ethics & Integrity Organisation', industry: 'policy', accent: '#c9a227', initials: 'EI',
    url: 'https://ethicsandintegrity.org/',
    short: 'Nairobi non-profit mainstreaming ethics across 35+ countries.',
    tagline: 'Mainstreaming ethics in every institution we touch.',
    services: ['Institutional website', 'Content architecture', 'UI/UX', 'SEO & accessibility'], tech: ['HTML5', 'CSS3', 'JavaScript', 'CMS-ready structure'],
    overview: 'A Nairobi-based non-profit building ethical culture, integrity and good governance across public, private and civil-society organisations — for over a decade, in 35+ countries.',
    problem: 'With more than ten years of work across 35+ countries, the organisation’s credibility was far bigger than its digital presence. Partners, funders and institutions needed one authoritative place to understand programmes, impact and how to engage.',
    solution: 'We structured a professional, trust-first website that organises programmes by audience, showcases international reach and makes partnership enquiries straightforward — all with the gravitas expected of a governance institution.',
    features: ['Programme and audience-based navigation', 'Impact and global-reach storytelling', 'Partnership and enquiry calls to action', 'Accessible, readable long-form content layouts', 'SEO foundations for institutional search'],
    stats: [{ v: '35+', l: 'Countries reached by the client', verified: true }, { v: '10+', l: 'Years of client impact', verified: true }, { v: '3', l: 'Sectors served: public, private, civil society', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }],
  },
  {
    slug: 'lajed-interiors', name: 'Lajed Interiors', industry: 'design', accent: '#b8895b', initials: 'LI',
    url: 'https://lajed-interiors.netlify.app/',
    short: 'Nairobi interior design studio — homes, hotels and offices.',
    tagline: 'More than designers.',
    services: ['Portfolio website', 'Visual storytelling', 'UI/UX', 'Local SEO'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    overview: 'Lajed Interiors is a Nairobi-based studio that believes great design begins with listening — creating refined, functional and enduring spaces for family homes, boutique hotels and corporate offices.',
    problem: 'An interior studio is judged visually. Their work was strong, but it wasn’t presented in a way that conveyed the same refinement online — so prospects couldn’t quickly see quality, range or how to start a project.',
    solution: 'We designed an elegant, image-led portfolio with generous white space, project galleries by space type, and a clear consultation path. The look mirrors the studio’s own restraint and precision.',
    features: ['Image-led galleries by space type', 'Elegant typography and generous white space', 'Consultation request form', 'Optimised images for fast loading', 'Local SEO for Nairobi searches'],
    stats: [{ v: '3', l: 'Project types: homes, hotels, offices', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }, { v: 'WebP', l: 'Optimised gallery imagery', verified: false }, { v: '1', l: 'Clear consultation CTA', verified: false }],
  },
  {
    slug: 'incad', name: 'INCAD — Institute for Capacity Development', industry: 'edu', accent: '#1f8a70', initials: 'IN',
    url: 'http://incad.org/',
    short: 'Professional training institution — 14+ years building capacity.',
    tagline: 'Fourteen-plus years of building capacity, deliberately.',
    services: ['Institutional website', 'Programme catalogue', 'UI/UX', 'SEO'], tech: ['HTML5', 'CSS3', 'JavaScript'],
    overview: 'InCAD is a professional training institution registered in 2011, dedicated to organisational performance through research, staff empowerment and ethical capacity development — serving organisations, counties, government agencies and individuals.',
    problem: 'InCAD delivers demand-driven programmes to very different audiences — counties, agencies, organisations and individuals. Each group needed to find relevant training quickly, and the institution needed to project the authority earned over 14+ years.',
    solution: 'We reorganised the site around audiences and programmes, added clear credibility signals and made enquiries and training requests easy at every step — wrapped in a professional, dependable look.',
    features: ['Audience-based programme discovery', 'Credibility: registered 2011, 14+ years of delivery', 'Training enquiry and request flows', 'Clean, readable programme pages', 'Fast and fully responsive'],
    stats: [{ v: '14+', l: 'Years of client track record', verified: true }, { v: '2011', l: 'Institution registered', verified: true }, { v: '4', l: 'Audiences served', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }],
  },
  {
    slug: 'thinkdoctors-assessments', name: 'ThinkDoctors Psychological Assessments', industry: 'health', accent: '#6c63ff', initials: 'TD',
    url: 'https://thinkdoctorassessments.com/',
    short: 'AI-driven, evidence-based wellbeing assessments — globally.',
    tagline: 'Clear, accessible wellbeing assessments — without diagnosis.',
    services: ['Web app development', 'AI integration', 'UI/UX design', 'Security & privacy'], tech: ['React', 'Node.js', 'MongoDB', 'OpenAI API', 'Auth0', 'Netlify'],
    overview: 'An AI-driven, evidence-based platform providing clear, accessible wellbeing assessments without diagnosis, using established psychological questionnaires.',
    problem: 'People want to understand their wellbeing, but clinical access is limited and results are often confusing. The platform had to feel safe, never diagnose, protect extremely sensitive data and work for a global audience.',
    solution: 'We built a secure React/Node platform that delivers validated questionnaires with nuanced AI-assisted feedback. Privacy-by-design, authentication and multilingual support keep it trustworthy and inclusive.',
    features: ['Validated psychological questionnaires', 'AI-assisted, non-diagnostic feedback (OpenAI)', 'Privacy-by-design with Auth0 security', 'Multilingual, trauma-informed UX', 'Admin dashboard for assessment management'],
    stats: [{ v: '10,000+', l: 'Assessments in the first quarter', verified: true }, { v: '15', l: 'Countries using the platform', verified: true }, { v: '100%', l: 'Non-diagnostic, privacy-first design', verified: false }, { v: '24/7', l: 'Self-serve availability', verified: false }],
    testimonial: { q: 'The AI-driven psychological assessment platform developed by EonTech is world-class. They handled sensitive data with utmost security and created an intuitive user experience.', by: 'Delroy M.', role: 'Founder, ThinkDoctors' },
  },
  {
    slug: 'phaltom-motors', name: 'Phaltom Motors', industry: 'trades', accent: '#e63946', initials: 'PM',
    url: 'https://phaltom-motors-ltd.netlify.app/',
    short: 'Automotive sales & service website built to generate enquiries.',
    tagline: 'A showroom that never closes.',
    services: ['Automotive website', 'Inventory showcase', 'Enquiry funnels', 'SEO'], tech: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    overview: 'Phaltom Motors Ltd is an automotive business that needed a credible digital showroom — presenting vehicles and services clearly and turning browsers into test-drive and quote enquiries.',
    problem: 'Vehicle buyers research online first. Without a polished showroom, clear vehicle information and instant contact options, a motor business loses leads to competitors who answer faster and look more trustworthy.',
    solution: 'We delivered a bold, image-led showroom with clear vehicle and service presentation, one-tap WhatsApp and call actions, and enquiry forms placed where buyers are ready to act.',
    features: ['Image-led vehicle & service showcase', 'One-tap WhatsApp / call / quote CTAs', 'Enquiry forms for test drives and quotes', 'Bold brand styling with fast load', 'Local SEO for vehicle searches'],
    stats: [{ v: '24/7', l: 'Digital showroom', verified: false }, { v: '1-tap', l: 'WhatsApp & call enquiries', verified: false }, { v: '100%', l: 'Mobile responsive', verified: false }, { v: '< 2s', l: 'Target load time', verified: false }],
  },
  {
    slug: 'gilex-scrubs-and-wears', name: 'Gilex Scrubs & Wears', industry: 'ecom', accent: '#0ea5a4', initials: 'GX',
    url: 'https://gilex.co.ke/',
    short: 'E-commerce for medical scrubs, maternity wear and ergonomic gear.',
    tagline: 'Medical apparel that healthcare heroes are proud to wear.',
    services: ['E-commerce platform', 'Product catalogue', 'Checkout optimisation', 'SEO'], tech: ['E-commerce platform', 'HTML5', 'CSS3', 'JavaScript'],
    overview: 'Founded in 2020 by Gideon, a former nurse, Gilex Scrubs & Wears transforms medical apparel from basic uniforms into professional, stylish and comfortable gear — scrubs, medical maternity wear, ergonomic equipment and accessories — serving thousands of healthcare professionals across Kenya and beyond.',
    problem: 'Healthcare workers need to compare sizes, fabrics and styles confidently without visiting a shop — and the brand needed an online store that could present non-fading, quick-drying, 4-way-stretch products with the same quality it delivers.',
    solution: 'We built a clear, trust-building e-commerce experience with organised categories, rich product pages, fabric and fit information, and a smooth mobile checkout for busy professionals shopping between shifts.',
    features: ['Category structure: scrubs, maternity, ergonomics, accessories', 'Rich product pages with fabric & fit details', 'Customisable-apparel enquiry path', 'Mobile-first, quick checkout', 'Brand story: from nurse to founder'],
    stats: [{ v: '2020', l: 'Brand founded', verified: true }, { v: '1000s', l: 'Healthcare professionals served', verified: true }, { v: '4-way', l: 'Stretch fabric technology showcased', verified: true }, { v: '24/7', l: 'Online ordering', verified: false }],
  },
  {
    slug: 'whatsapp-advert-manager', name: 'WhatsApp Advert Manager', industry: 'tech', accent: '#25d366', initials: 'WA', kind: 'github',
    url: 'https://github.com/VincentOracle/WhatsApp-Advert-Manager', urlLabel: 'View on GitHub',
    short: 'Local app to organise posters, captions, groups & daily campaigns.',
    tagline: 'Daily WhatsApp advertising — organised, scheduled, one tap to send.',
    services: ['Custom software', 'Workflow automation', 'Mobile access (LAN)', 'UI/UX'], tech: ['Python', 'Web app', 'Windows 11 host', 'Android access over Wi-Fi'],
    overview: 'An application for organising advertising posters, captions, group lists and daily campaigns. It runs on a Windows 11 laptop and is accessed from an Android phone over the same Wi-Fi network.',
    problem: 'Marketers who advertise across many WhatsApp groups juggle posters, captions and group lists in scattered folders and chats — wasting time daily and risking missed or duplicated posts.',
    solution: 'We built a single hub that stores a directory of WhatsApp groups and categories, uploads posters, saves captions with daily campaign date/time, shows today’s campaigns and history, and opens WhatsApp with the caption ready to paste — or uses Android’s share sheet to send poster and caption together.',
    features: ['Manual directory of WhatsApp groups & categories', 'Poster upload and storage', 'Captions with daily campaign date/time', 'Today’s campaigns and full history', 'Opens WhatsApp Web/app with caption ready; Android share sheet support'],
    stats: [{ v: '1', l: 'Hub for posters, captions & groups', verified: true }, { v: '2', l: 'Devices: Windows host + Android phone', verified: true }, { v: '1-tap', l: 'Hand-off to WhatsApp', verified: true }, { v: '0', l: 'Cloud accounts needed — runs on your Wi-Fi', verified: false }],
  },
  {
    slug: 'dataupskill', name: 'DataUpskill Ltd', industry: 'edu', accent: '#f59e0b', initials: 'DU',
    url: 'https://www.dataupskill.co.ke/',
    short: 'Data analytics training, research and consulting hub.',
    tagline: 'Empowering people and organisations to harness data.',
    services: ['Web platform', 'E-learning', 'Dashboard design', 'UI/UX'], tech: ['Python / Django', 'React', 'PostgreSQL', 'Docker', 'Google Cloud', 'Vertex AI'],
    overview: 'DataUpskill empowers organisations and individuals to harness data through advanced analytics, research excellence and strategic consulting — with training, research and impact-evaluation services across East Africa.',
    problem: 'DataUpskill needed one platform to deliver data-science training, host research dashboards and support impact evaluation for clients across East Africa — without stitching together separate tools.',
    solution: 'We built a Django/React platform with embedded notebooks, real-time dashboards and e-learning modules, and integrated Vertex AI for predictive analytics.',
    features: ['E-learning modules with embedded notebooks', 'Real-time research dashboards', 'Predictive analytics with Vertex AI', 'Course enrolment and programme pages', 'Secure organisation / learner access'],
    stats: [{ v: '200+', l: 'Professionals trained in 6 months', verified: true }, { v: '15', l: 'Organisations using the research portal', verified: true }, { v: '40%', l: 'Faster data processing', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }],
  },
  {
    slug: 'disam-cleaning-and-pest-control', name: 'Disam Cleaning & Pest Control', industry: 'trades', accent: '#16a34a', initials: 'DC',
    url: 'https://disamcleaningpestcontrol.netlify.app/',
    short: 'Cleaning and pest-control website built for local lead generation.',
    tagline: 'A spotless digital presence that fills the diary.',
    services: ['Website design', 'Local SEO', 'Booking & quote forms', 'Google Maps'], tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Netlify', 'Google Maps API', 'Formspree'],
    overview: 'Meticulous cleaning and proactive pest-management solutions that combine industry-leading techniques with a client-first approach.',
    problem: 'A growing cleaning company needed a professional website that would generate leads and showcase services — competing in a crowded Nairobi market where customers choose whoever looks reliable and responds first.',
    solution: 'We designed a fast, mobile-first site with service booking forms, local SEO optimisation and Google Maps integration — making it easy for homes and businesses to request a quote in seconds.',
    features: ['Service pages for cleaning and pest control', 'Quote / booking forms with instant notification', 'Google Maps and local SEO', 'Trust sections: process, guarantees, contact', 'Fast, mobile-first build'],
    stats: [{ v: '+40%', l: 'Increase in inquiries', verified: true }, { v: '#1', l: 'Ranking for “cleaning services Nairobi”', verified: true }, { v: '3', l: 'New locations expanded to', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }],
    testimonial: { q: 'Our new website has brought in 40% more inquiries. The team made the process simple and delivered a beautiful, fast-loading site that perfectly represents our brand.', by: 'Seth Odoyo', role: 'CEO, Disam Cleaning Services' },
  },
  {
    slug: 'hem-fabrications', name: 'Hem Fabrications & Metal Works', industry: 'trades', accent: '#f97316', initials: 'HF',
    url: 'https://hemfabricationsexperts.netlify.app/',
    short: 'Welding & metal-fabrication portfolio built to win commercial work.',
    tagline: 'Durable, functional and beautifully made metal.',
    services: ['Portfolio website', 'Project gallery', 'Contact & quote forms', 'Local SEO'], tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Netlify'],
    overview: 'Professional welding and metal-fabrication services, specialising in custom metal solutions that combine durability, functionality and aesthetic appeal.',
    problem: 'A skilled local fabrication business needed a digital portfolio to attract commercial and residential clients — customers who judge by seeing finished work and want to ask for a quote quickly.',
    solution: 'We built a clean, image-rich website showcasing past projects, with contact forms and local SEO to reach buyers across the region.',
    features: ['Image-rich project gallery', 'Service pages: gates, structures, custom metalwork', 'Quote and contact forms', 'Local SEO for regional searches', 'Lightweight, mobile-first pages'],
    stats: [{ v: '3×', l: 'Lead generation', verified: true }, { v: '+1', l: 'New service region added', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }, { v: '< 2s', l: 'Target load time', verified: false }],
  },
  {
    slug: 'gunduziai', name: 'GunduziAI', industry: 'tech', accent: '#22c55e', initials: 'GA', kind: 'github',
    url: 'https://github.com/VincentOracle/GunduziAI-AI-DRIVEN-PLANT-DISEASE-DETECTION-SYSTEM', urlLabel: 'View on GitHub',
    short: 'CNN-powered plant disease detection for Kenyan farmers.',
    tagline: 'Real-time crop-health diagnostics in a farmer’s pocket.',
    services: ['Machine learning', 'Computer vision', 'Web / mobile interface', 'Agri-tech'], tech: ['Python', 'TensorFlow / CNN', 'Computer vision', 'Web app'],
    overview: 'An intelligent plant-disease detection platform that uses Convolutional Neural Networks (CNNs) to empower Kenyan farmers with real-time crop-health diagnostics and treatment recommendations.',
    problem: 'Crop diseases are often identified too late — extension officers are scarce, and wrong or delayed treatment costs smallholder farmers harvests and income.',
    solution: 'We trained CNN models to recognise plant diseases from leaf images and wrapped them in a simple interface that returns a diagnosis with practical treatment recommendations, in seconds.',
    features: ['Image-based disease detection with CNNs', 'Instant diagnosis and treatment recommendations', 'Simple interface designed for farmers', 'Extensible to new crops and diseases', 'Open repository on GitHub'],
    stats: [{ v: 'CNN', l: 'Deep-learning model architecture', verified: true }, { v: 'Real-time', l: 'Diagnosis from a photo', verified: true }, { v: 'Kenya', l: 'Built for Kenyan farmers', verified: true }, { v: 'Open', l: 'Source code on GitHub', verified: true }],
  },
  {
    slug: 'pulsepolicy', name: 'PulsePolicy', industry: 'policy', accent: '#0ea5e9', initials: 'PP',
    url: 'https://pulsepolicies.netlify.app/',
    short: 'Data-driven policy research, dashboards and training for governments & NGOs.',
    tagline: 'Policy decisions powered by real-time evidence.',
    services: ['Web platform', 'Data visualisation', 'E-learning', 'Dashboard design'], tech: ['React', 'D3.js', 'Python / Django', 'PostgreSQL', 'GraphQL', 'Docker'],
    overview: 'PulsePolicy provides research, data analytics and strategic advisory services for governments, NGOs and private-sector stakeholders — turning evidence into better policy.',
    problem: 'Governments and NGOs needed real-time access to policy data, impact evaluations and training in one place — instead of waiting weeks for static reports.',
    solution: 'We built interactive D3 dashboards on a secure API layer, with e-learning modules powered by Python/Django and GraphQL.',
    features: ['Interactive policy and impact dashboards', 'Secure API layer (GraphQL)', 'E-learning modules for policy professionals', 'Automated report generation', 'Role-based access for agencies'],
    stats: [{ v: '15', l: 'Government agencies onboarded', verified: true }, { v: '200+', l: 'Policy professionals trained', verified: true }, { v: '40%', l: 'Faster report generation', verified: true }, { v: '100%', l: 'Mobile responsive', verified: false }],
  },
];

// Derived defaults
projects.forEach((p, i) => {
  p.n = i + 1;
  p.kind = p.kind || 'web';
  p.urlLabel = p.urlLabel || 'Visit live site';
  p.host = p.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '');
  p.logoExt = p.logoExt || 'svg';
  p.shotExt = p.shotExt || 'svg';
  p.shots = shotCaps.map((c, k) => ({ src: `img/projects/${p.slug}/shot-${k + 1}.${p.shotExt}`, cap: c }));
  p.logo = `img/projects/${p.slug}/logo.${p.logoExt}`;
  p.industryLabel = industries.find((x) => x.key === p.industry).label;
});

module.exports = { projects, industries };
