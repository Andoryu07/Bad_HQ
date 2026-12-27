// Keeps the Android home screen widgets in step with the app. The widgets are
// native, so they cannot read localStorage: every change sends them a small
// snapshot of the habits, with each icon already drawn as a picture.
import { registerPlugin } from '@capacitor/core';
import { getState, subscribe } from './store.js';
import { icon } from './icons.js';
import { milestones } from './stats.js';
import { isNative } from './native.js';

const BADGE = 132; // pixels: the 44dp the widget picker shows, at 3x
const badges = new Map();

// The app's tilted icon badge, as a base64 PNG.
async function drawBadge(name, color) {
  const key = name + color;
  if (badges.has(key)) return badges.get(key);
  const glyph = icon(name, { size: 24 }).replace('<svg', '<svg x="10" y="10"').replaceAll('currentColor', '#141210');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${BADGE}" height="${BADGE}" viewBox="0 0 44 44">
    <g transform="rotate(-5 22 22)"><rect x="5.5" y="5.5" width="35" height="35" rx="10" fill="#141210"/>
    <rect x="4" y="4" width="35" height="35" rx="10" fill="${color}" stroke="#141210" stroke-width="2"/>
    <g transform="translate(-0.5 -0.5)">${glyph}</g></g></svg>`;
  const img = new Image();
  img.src = 'data:image/svg+xml,' + encodeURIComponent(svg);
  await img.decode();
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = BADGE;
  canvas.getContext('2d').drawImage(img, 0, 0, BADGE, BADGE);
  const png = canvas.toDataURL('image/png').split(',')[1];
  badges.set(key, png);
  return png;
}

export async function widgetSnapshot() {
  const habits = await Promise.all(
    getState().habits.map(async ({ id, name, color, start, icon: glyph }) => ({
      id,
      name,
      color,
      start,
      badge: await drawBadge(glyph, color).catch(() => ''),
    })),
  );
  return { milestones: milestones.map(({ ms, label }) => ({ ms, label })), habits };
}

export function setupWidgets() {
  if (!isNative) return;
  const bridge = registerPlugin('WidgetBridge');
  // One at a time, so an older snapshot can never land after a newer one.
  let queue = Promise.resolve();
  const push = () => {
    queue = queue
      .then(async () => bridge.sync({ data: JSON.stringify(await widgetSnapshot()) }))
      .catch((err) => console.warn('Widgets not updated', err));
  };
  subscribe(push);
  push();
}
