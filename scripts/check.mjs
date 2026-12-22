import { readFileSync, existsSync, readdirSync } from 'node:fs';
const html = readFileSync('dist/index.html', 'utf8');
const fail = [];
for (const marker of ['CREATIVE WORK', 'VIEW OUR WORK', 'HAVE A PROJECT', 'START A CONVERSATION', 'www.apex-bee.com.ng', 'wa.me/2348106821963'])
  if (!html.includes(marker)) fail.push('missing marker: ' + marker);
const graphic = readdirSync('dist/assets/media/graphic-design');
const motion = readdirSync('dist/assets/media/motion-graphics').filter(f => /\.(mp4|mov|webm)$/i.test(f));
if (graphic.length !== 17) fail.push('graphic count ' + graphic.length);
if (motion.length !== 8) fail.push('motion count ' + motion.length);
if ((html.match(/<video/g) || []).length !== 12) fail.push('video elements != 12');
const web = readdirSync('dist/assets/media/web-development').filter(f => /\.(mp4|mov|webm|png)$/i.test(f));
if (web.length !== 7) fail.push('web count ' + web.length);
if (!html.includes('id="web-development"')) fail.push('missing web section');
for (const f of ['dist/assets/landing.css', 'dist/assets/landing.js', 'dist/assets/brand/logo-symbol.svg'])
  if (!existsSync(f)) fail.push('missing ' + f);
if (/testimonial|5-star|rated/i.test(html)) fail.push('invented claim content present');
if (fail.length) { console.error('FAIL\n' + fail.join('\n')); process.exit(1); }
console.log(`PASS — landing markers, ${graphic.length} graphic images, ${motion.length} motion files (7 playable in page), assets present.`);
