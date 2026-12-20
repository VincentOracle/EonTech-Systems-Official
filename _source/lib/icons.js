// Inline-SVG sprite builder. Icons are vendored in _source/icons so the project builds without node_modules.
const fs = require('fs');
const path = require('path');
const dir = path.join(__dirname, '..', 'icons');
const LINKEDIN = 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z';

function load(name) {
  if (name === 'brand:linkedin') return { brand: true, inner: `<path d="${LINKEDIN}"/>` };
  const brand = name.startsWith('brand:');
  const file = path.join(dir, (brand ? 'brand-' : '') + name.replace('brand:', '') + '.svg');
  if (!fs.existsSync(file)) throw new Error('Missing icon ' + name + ' (vendor it into _source/icons)');
  const svg = fs.readFileSync(file, 'utf8');
  const inner = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>.*?<\/title>/, '').trim();
  return { brand, inner };
}
const id = (n) => 'i-' + n.replace(':', '-');
function icon(ctx, name, cls = '') {
  ctx.icons.add(name);
  const b = name.startsWith('brand:') ? ' i-brand' : '';
  return `<svg class="i${b}${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="#${id(name)}"/></svg>`;
}
function sprite(ctx) {
  const syms = [...ctx.icons].sort().map((n) => {
    const { inner } = load(n);
    return `<symbol id="${id(n)}" viewBox="0 0 24 24">${inner}</symbol>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">${syms.join('')}</svg>`;
}
module.exports = { icon, sprite };
