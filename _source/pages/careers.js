const ui = require('../lib/ui');
const S = require('../lib/schema');
const { icon } = require('../lib/icons');
const { u, wa } = ui;
const jobs = [
  ['Development', 'Software Engineer', 'Mid–Senior', 'Design and build scalable web and mobile software using modern practices.', ['3+ years programming experience', 'JavaScript/TypeScript, React, Node.js'], ['JavaScript', 'React', 'Node.js']],
  ['Data Science', 'Data Scientist', 'Mid', 'Develop machine-learning models and data-driven solutions for complex business problems.', ['Degree in CS, Stats or related field', 'Python/R and ML frameworks'], ['Python', 'SQL', 'TensorFlow']],
  ['Security', 'Cyber Security Specialist', 'Senior', 'Protect systems and infrastructure through assessments, hardening and incident response.', ['5+ years security experience', 'CISSP / CEH certifications an advantage'], ['Pen testing', 'Firewalls']],
  ['Quality', 'QA Engineer', 'Mid', 'Ensure product quality through rigorous test planning and automation.', ['2+ years QA experience', 'Testing frameworks knowledge'], ['Selenium', 'Jest']],
  ['Management', 'Project Manager', 'Senior', 'Lead cross-functional teams to deliver technology projects on time and on budget.', ['5+ years PM experience', 'Agile/Scrum, technical background'], ['Agile', 'Scrum']],
  ['Infrastructure', 'Network Engineer', 'Mid', 'Design, implement and maintain network infrastructure for optimal performance.', ['3+ years experience', 'CCNA/CCNP, firewall knowledge'], ['Cisco', 'Cloud networking']],
];
module.exports = [{
  file: 'careers_eontech.html',
  title: 'Careers at EonTech Systems | Software, Data & Security Jobs in Nairobi',
  desc: 'Join EonTech Systems — open roles for software engineers, data scientists, security specialists, QA, project managers and network engineers in Nairobi, Kenya.',
  keywords: 'tech jobs Nairobi, software engineer jobs Kenya, data scientist jobs Kenya, EonTech careers',
  schema: [S.crumbs([['Home', ''], ['Careers', 'careers_eontech.html']])],
  body(ctx) {
    const ic = (n) => icon(ctx, n);
    const perks = [['rocket', 'Meaningful projects', 'Work on systems that serve real organisations across industries.'], ['graduation-cap', 'Learning & growth', 'Mentorship and room to grow your skills.'], ['smartphone', 'Flexible work', 'Hybrid and remote-friendly working arrangements.'], ['users', 'Collaborative culture', 'A small, ambitious team where your ideas matter.']];
    const hire = [['Application review', 'We review your application and portfolio within 3–5 business days.'], ['Screening call', 'A 30-minute conversation about your experience.'], ['Technical assessment', 'A role-specific exercise (coding challenge or case study).'], ['Team interviews', 'Meet your potential manager and teammates.'], ['Offer & onboarding', 'Successful candidates receive an offer and structured onboarding.']];
    return `${ui.pageHero(ctx, { eyebrow: 'Careers', title: 'Build the future <span class="grad-text">with EonTech</span>', lead: 'Join a team of innovators shaping the digital landscape across Kenya and beyond.', crumbs: [['Careers']], actions: '<a class="btn btn--primary" href="#openings">View open positions</a>' })}
<section class="sec sec--weave" id="openings"><div class="container">${ui.sectionHead('Open positions', 'Find the role for your ambition')}<div class="grid g2">${jobs.map(([cat, t, lvl, d, req, tags], i) => `<article class="card job reveal" style="--d:${(i % 2) * 70}ms"><div class="job__top"><div><span class="chip">${cat}</span><h3>${t}</h3><small style="color:var(--muted)">${lvl} level · Nairobi / hybrid</small></div><a class="btn btn--primary btn--sm" href="mailto:careers@eontechsystems.com?subject=${encodeURIComponent('Application: ' + t)}">Apply now</a></div><p style="margin-top:.8rem">${d}</p><ul>${req.map((r) => `<li>${r}</li>`).join('')}</ul><div class="chips">${tags.map((x) => `<span class="chip">${x}</span>`).join('')}</div></article>`).join('')}</div>
<p class="lead" style="text-align:center;margin-top:2rem">Don’t see your role? Email <a href="mailto:careers@eontechsystems.com" style="color:var(--blue);text-decoration:underline">careers@eontechsystems.com</a> with your CV and portfolio.</p></div></section>
<section class="sec sec--white"><div class="container">${ui.sectionHead('Why EonTech', 'More than just a job')}<div class="grid g4">${perks.map(([i, t, d]) => `<div class="card reveal"><span class="ic-box">${ic(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
<section class="sec sec--weave"><div class="container" style="max-width:860px">${ui.sectionHead('Hiring process', 'What to expect')}<ol class="timeline">${hire.map(([t, d]) => `<li class="reveal"><b>${t}</b><p>${d}</p></li>`).join('')}</ol></div></section>
${ui.ctaBand(ctx, { title: 'Ready to join the team?', text: 'Send us your CV and a few lines about what you want to build.', source: 'careers-cta' })}`;
  },
}];
