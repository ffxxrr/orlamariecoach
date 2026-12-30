// Writes design/tokens.css from design/tokens.json. Run: node design/build-tokens.js
const fs = require('fs');
const path = require('path');
const t = require('./tokens.json');
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());
const v = [];
for (const [k, c] of Object.entries(t.color)) v.push(['color-' + kebab(k), c.value]);
for (const k of ['heading', 'body']) v.push(['font-' + k, `'${t.font[k].family}', ${t.font[k].fallback}`]);
for (const [k, x] of Object.entries(t.type.web)) v.push(['text-' + k, x]);
for (const [k, x] of Object.entries(t.type.print)) v.push(['print-' + k, x]);
for (const [k, x] of Object.entries(t.leading)) v.push(['leading-' + k, x]);
v.push(['label-tracking', t.label.tracking]);
for (const [k, x] of Object.entries(t.space)) if (typeof x === 'string') v.push(['space-' + kebab(k), x]);
for (const [k, x] of Object.entries(t.radius.web)) v.push(['radius-' + k, x]);
for (const [k, x] of Object.entries(t.radius.print)) v.push(['print-radius-' + k, x]);
for (const [k, x] of Object.entries(t.line)) v.push(['line-' + k, x]);
const css = '/* Made by design/build-tokens.js from tokens.json. Change tokens.json, not this file. */\n:root {\n' +
  v.map(([k, x]) => `  --om-${k}: ${x};`).join('\n') + '\n}\n';
fs.writeFileSync(path.join(__dirname, 'tokens.css'), css);
console.log('Wrote design/tokens.css,', v.length, 'tokens');
