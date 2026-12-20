// Generates clean SVG placeholders for project logos & screenshots (never overwrites real images you add).
const fs = require('fs');
const path = require('path');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function logo(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" role="img" aria-label="${esc(p.name)} logo placeholder"><rect width="320" height="200" fill="#fff"/><rect x="108" y="30" width="104" height="104" rx="26" fill="${p.accent}"/><text x="160" y="97" text-anchor="middle" font-family="Space Grotesk,Inter,Arial,sans-serif" font-size="40" font-weight="700" fill="#fff">${esc(p.initials)}</text><text x="160" y="164" text-anchor="middle" font-family="Space Grotesk,Inter,Arial,sans-serif" font-size="${p.name.length > 22 ? 14 : 17}" font-weight="700" fill="#0b1430">${esc(p.name.length > 30 ? p.name.slice(0, 29) + '…' : p.name)}</text><text x="160" y="185" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="10" fill="#8b97b5">REPLACE: img/projects/${p.slug}/logo.png</text></svg>`;
}
function shot(p, i, cap) {
  const a = p.accent;
  const bars = [0, 1, 2].map((k) => `<rect x="${60 + k * 250}" y="330" width="220" height="130" rx="12" fill="#fff" opacity=".92"/><rect x="${76 + k * 250}" y="346" width="120" height="10" rx="5" fill="${a}" opacity=".7"/><rect x="${76 + k * 250}" y="368" width="180" height="8" rx="4" fill="#c9d2ea"/><rect x="${76 + k * 250}" y="384" width="150" height="8" rx="4" fill="#c9d2ea"/>`).join('');
  const dash = i === 3 ? `<rect x="60" y="150" width="190" height="150" rx="12" fill="#fff"/><path d="M80 270 L120 220 L155 245 L200 185 L235 205" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="270" y="150" width="190" height="150" rx="12" fill="#fff"/>${[0, 1, 2, 3, 4].map((k) => `<rect x="${290 + k * 32}" y="${270 - (k * 23 % 90 + 30)}" width="20" height="${k * 23 % 90 + 30}" rx="4" fill="${a}" opacity="${.5 + k * .1}"/>`).join('')}<rect x="480" y="150" width="190" height="150" rx="12" fill="#fff"/><circle cx="575" cy="225" r="46" fill="none" stroke="#e1e7f6" stroke-width="16"/><path d="M575 179 A46 46 0 1 1 531 240" stroke="${a}" stroke-width="16" fill="none" stroke-linecap="round"/><rect x="690" y="150" width="190" height="150" rx="12" fill="#fff"/><rect x="706" y="170" width="100" height="10" rx="5" fill="${a}"/><rect x="706" y="195" width="150" height="8" rx="4" fill="#c9d2ea"/><rect x="706" y="212" width="130" height="8" rx="4" fill="#c9d2ea"/>` : `<rect x="60" y="140" width="520" height="22" rx="11" fill="#fff" opacity=".95"/><rect x="60" y="180" width="360" height="22" rx="11" fill="#fff" opacity=".7"/><rect x="60" y="240" width="150" height="40" rx="20" fill="#fff"/><rect x="226" y="240" width="150" height="40" rx="20" fill="none" stroke="#fff" stroke-width="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 600" role="img" aria-label="${esc(p.name)} — ${esc(cap)} (placeholder)"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="#0a1437"/></linearGradient></defs><rect width="960" height="600" fill="#e9eefb"/><rect width="960" height="52" fill="#fff"/><circle cx="26" cy="26" r="6" fill="#ff6b6b"/><circle cx="48" cy="26" r="6" fill="#ffc94d"/><circle cx="70" cy="26" r="6" fill="#3ddc97"/><rect x="110" y="14" width="500" height="24" rx="12" fill="#eef2fb"/><text x="124" y="31" font-family="Inter,Arial,sans-serif" font-size="12" fill="#7a89ad">${esc(p.host)}</text><rect y="52" width="960" height="548" fill="url(#g)"/>${dash}${i === 3 ? '' : bars}<rect x="260" y="500" width="440" height="64" rx="14" fill="rgba(4,10,28,.72)"/><text x="480" y="527" text-anchor="middle" font-family="Space Grotesk,Inter,Arial,sans-serif" font-size="16" font-weight="700" fill="#fff">${esc(cap)}</text><text x="480" y="549" text-anchor="middle" font-family="Inter,Arial,sans-serif" font-size="12" fill="#26d48c">REPLACE with real screenshot: img/projects/${p.slug}/shot-${i + 1}.*</text></svg>`;
}
function make(root, projects) {
  let n = 0;
  projects.forEach((p) => {
    const dir = path.join(root, 'img', 'projects', p.slug); fs.mkdirSync(dir, { recursive: true });
    const has = (stem) => fs.readdirSync(dir).some((f) => f.startsWith(stem + '.'));
    if (!has('logo')) { fs.writeFileSync(path.join(dir, 'logo.png'), logo(p)); n++; }
    p.shots.forEach((s, i) => { if (!has('shot-' + (i + 1))) { fs.writeFileSync(path.join(dir, `shot-${i + 1}.svg`), shot(p, i, s.cap)); n++; } });
  });
  return n;
}
module.exports = { make };
