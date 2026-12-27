// Renders the app icon (assets/icon.svg) into every size the web app and
// the Android and Windows apps need. Run with: node scripts/make-icons.mjs
import sharp from 'sharp';
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('..', import.meta.url);
const path = (p) => fileURLToPath(new URL(p, root));
const svg = readFileSync(path('assets/icon.svg'), 'utf-8');

const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
const background = inner.match(/<g id="background">[\s\S]*?<\/g>/)[0];
const foreground = inner.replace(background, '');

const art = (body, viewBox = '0 0 1024 1024', defs = '') =>
  Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${defs}${body}</svg>`);
const clipped = (shape) => art(`<g clip-path="url(#c)">${inner}</g>`, undefined, `<clipPath id="c">${shape}</clipPath>`);
const png = (input, size, file) => sharp(input, { density: 144 }).resize(size, size).png().toFile(path(file));

const full = art(inner);
const rounded = clipped('<rect width="1024" height="1024" rx="230"/>');
const round = clipped('<circle cx="512" cy="512" r="512"/>');

// Web app / PWA
writeFileSync(path('public/icons/icon.svg'), svg);
await png(full, 192, 'public/icons/icon-192.png');
await png(full, 512, 'public/icons/icon-512.png');
await png(full, 180, 'public/icons/apple-touch-icon.png');
// Maskable: zoom out a little so the hands survive any mask shape.
await png(art(inner, '-90 -90 1204 1204'), 512, 'public/icons/maskable-512.png');

// Windows app
await png(rounded, 512, 'desktop/icon.png');

// Android launcher icons. Adaptive layers are 108dp with the middle 72dp
// visible, so they render the art together with its bleed.
const res = 'android/app/src/main/res';
const bleed = '-256 -256 1536 1536';
for (const [dpi, scale] of Object.entries({ ldpi: 0.75, mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 })) {
  const dir = `${res}/mipmap-${dpi}`;
  await png(art(foreground, bleed), 108 * scale, `${dir}/ic_launcher_foreground.png`);
  await png(art(background, bleed), 108 * scale, `${dir}/ic_launcher_background.png`);
  await png(rounded, 48 * scale, `${dir}/ic_launcher.png`);
  await png(round, 48 * scale, `${dir}/ic_launcher_round.png`);
}

// Android splash screens: same sizes as the existing files, icon in the middle.
for (const dir of readdirSync(path(res)).filter((d) => d.startsWith('drawable'))) {
  const file = path(`${res}/${dir}/splash.png`);
  if (!existsSync(file)) continue;
  const { width, height } = await sharp(file).metadata();
  const size = Math.round(Math.min(width, height) * 0.42);
  const logo = await sharp(rounded, { density: 144 }).resize(size, size).png().toBuffer();
  const out = await sharp({ create: { width, height, channels: 3, background: dir.includes('night') ? '#13120F' : '#F3EEE3' } })
    .composite([{ input: logo, gravity: 'centre' }])
    .png()
    .toBuffer();
  writeFileSync(file, out);
}

console.log('Icons written.');
