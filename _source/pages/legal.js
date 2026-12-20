const ui = require('../lib/ui');
const S = require('../lib/schema');
const fs = require('fs'); const path = require('path');
function render(file) {
  const lines = fs.readFileSync(path.join(__dirname, '../content', file), 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
  let html = '', list = false, last = '';
  for (const l of lines) {
    const m = l.match(/^\[(h\d)\]\s*(.*)$/);
    if (l.startsWith('- ')) { if (!list) { html += '<ul>'; list = true; } html += `<li>${l.slice(2).trim()}</li>`; continue; }
    if (list) { html += '</ul>'; list = false; }
    if (m) { if (m[1] !== 'h1') html += `<${m[1]}>${m[2]}</${m[1]}>`; else last = m[2]; }
    else html += `<p>${l}</p>`;
  }
  return list ? html + '</ul>' : html;
}
const mk = (file, key, title, desc, h) => ({ file, title, desc, schema: [S.crumbs([['Home', ''], [h, file]])],
  body(ctx) { return `${ui.pageHero(ctx, { eyebrow: 'Legal', title: h, lead: desc, crumbs: [[h]] })}<section class="sec sec--white"><div class="container"><article class="prose">${render(key)}</article></div></section>`; } });
module.exports = [
  mk('privacy-policy.html', 'privacy-policy.txt', 'Privacy Policy | EonTech Systems', 'How EonTech Systems collects, uses and protects your personal information.', 'Privacy Policy'),
  mk('terms.html', 'terms.txt', 'Terms of Service | EonTech Systems', 'The terms that govern use of EonTech Systems’ website and services.', 'Terms of Service'),
  mk('cookies-policy.html', 'cookies-policy.txt', 'Cookies Policy | EonTech Systems', 'How EonTech Systems uses cookies and similar technologies.', 'Cookies Policy'),
];
