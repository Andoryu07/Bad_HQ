// Hand-drawn 24x24 stroke icons. Every icon is drawn with currentColor
// so it picks up the ink colour of whatever it is placed on.

const paths = {
  smoking:
    '<path d="M2.5 14h13v4h-13z"/><path d="M11.5 14v4"/><path d="M18.5 14v4"/><path d="M21.5 14v4"/><path d="M17 10.5c0-2.5 3-2.5 3-5"/><path d="M20.5 9c0-1.6 1.5-2 1.5-3.5"/>',
  vaping:
    '<rect x="9" y="9" width="6" height="13" rx="2"/><path d="M10.5 9V5.5h3V9"/><path d="M12 17.5v.01"/><path d="M4 6.5a2.5 2.5 0 0 1 4-2 2.5 2.5 0 0 1 4.5 0"/><path d="M15 4a2.5 2.5 0 0 1 5 1.5"/>',
  alcohol:
    '<path d="M7 3h10l-.6 5.5a4.4 4.4 0 0 1-8.8 0z"/><path d="M7.4 7h9.2"/><path d="M12 13v8"/><path d="M8 21h8"/>',
  sugar:
    '<circle cx="12" cy="12" r="4"/><path d="M8.6 10 4 7v10l4.6-3"/><path d="M15.4 10 20 7v10l-4.6-3"/><path d="M10.5 10.5l3 3"/>',
  soda:
    '<path d="M6 8h12l-1.6 13H7.6z"/><path d="M12 8l2.2-6H17"/><path d="M6.6 12.5h10.8"/>',
  fastfood:
    '<path d="M4 11a8 6 0 0 1 16 0z"/><path d="M3 14.5h18"/><path d="M4 18h16v.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5z"/><path d="M9 7.5h.01M13 6.5h.01M15.5 8.5h.01"/>',
  coffee:
    '<path d="M4 9h12v6.5a4.5 4.5 0 0 1-4.5 4.5h-3A4.5 4.5 0 0 1 4 15.5z"/><path d="M16 11h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 2.5v3.5M12 2.5v3.5"/>',
  social:
    '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18.5h2"/><path d="M12 14l-2.4-2.3a1.6 1.6 0 0 1 2.4-2.1 1.6 1.6 0 0 1 2.4 2.1z"/>',
  gaming:
    '<path d="M6.5 8h11a4.5 4.5 0 0 1 4.5 4.5v2.2a2.8 2.8 0 0 1-5 1.8L15.4 15H8.6L7 16.5a2.8 2.8 0 0 1-5-1.8v-2.2A4.5 4.5 0 0 1 6.5 8z"/><path d="M7 10.5v3M5.5 12h3"/><path d="M15.5 11.5h.01M18 13h.01"/>',
  gambling:
    '<rect x="3" y="3" width="18" height="18" rx="3.5"/><path d="M8 8h.01M16 8h.01M12 12h.01M8 16h.01M16 16h.01"/>',
  porn:
    '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3.5 3.5l17 17"/>',
  weed:
    '<path d="M12 21v-6"/><path d="M12 15c-1.4-3-1.4-8 0-12 1.4 4 1.4 9 0 12z"/><path d="M12 15C9 14 6 11 5 7c4 1 6.5 4 7 8z"/><path d="M12 15c3-1 6-4 7-8-4 1-6.5 4-7 8z"/><path d="M12 15c-2.2.6-5 .4-7.5-1.2M12 15c2.2.6 5 .4 7.5-1.2"/>',
  nails:
    '<path d="M9 22V6.5a3 3 0 0 1 6 0V22"/><path d="M10.6 7a1.4 1.4 0 0 1 2.8 0v2.6h-2.8z"/><path d="M9 14.5h6M9 18h6"/>',
  shopping:
    '<path d="M5 7.5h14L18 21H6z"/><path d="M9 10.5V6.5a3 3 0 0 1 6 0v4"/>',
  snooze:
    '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M5 3.5 2.5 6M19 3.5 21.5 6"/>',
  swearing:
    '<path d="M3.5 4h17v12H9l-5.5 4.5z"/><path d="M9.5 7.5 8.5 13M13 7.5l-1 5.5M7.5 9.3h6M7 11.3h6"/><path d="M16.5 7.5v3M16.5 13v.01"/>',
  binge:
    '<rect x="3" y="6.5" width="18" height="13" rx="2"/><path d="M8 2.5l4 4 4-4"/><path d="M10.5 10.5v5l4-2.5z"/>',
  custom: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  skull:
    '<path d="M12 3a8 8 0 0 0-5 14.2V21h10v-3.8A8 8 0 0 0 12 3z"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><path d="M10.5 21v-2.5M13.5 21v-2.5"/>',
  pill:
    '<path d="M10.5 3.5a4.95 4.95 0 0 1 7 7l-7 7a4.95 4.95 0 0 1-7-7z"/><path d="M7 7l7 7"/>',
  flame:
    '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2.5 4-2.5 6C10 9.5 9.5 8 9.5 6 7 8.5 5 11.5 5 15a7 7 0 0 0 7 7z"/>',
  heart:
    '<path d="M12 20.5 4 12.7a4.8 4.8 0 0 1 8-5.3 4.8 4.8 0 0 1 8 5.3z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/>',
  money:
    '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v.01M18 14.5v.01"/>',
  // UI icons
  plus: '<path d="M12 5v14M5 12h14"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  home:
    '<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5h4v5"/>',
  gear:
    '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  trash:
    '<path d="M4 7h16"/><path d="M9.5 7V4h5v3"/><path d="M6 7l1 13h10l1-13"/><path d="M10 11v5M14 11v5"/>',
  reset: '<path d="M4 4v5h5"/><path d="M5 13a7.5 7.5 0 1 0 2-6l-3 3"/>',
  check: '<path d="M4.5 12.5l5 5 10-11"/>',
  lock:
    '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/><path d="M12 14.5v2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  repeat: '<path d="M4 10V8a3 3 0 0 1 3-3h12l-3-3M20 14v2a3 3 0 0 1-3 3H5l3 3"/>',
  trophy:
    '<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/><path d="M12 14v4M8 21h8M9.5 18h5"/>',
  download: '<path d="M12 4v11M7 10.5l5 5 5-5"/><path d="M4.5 20h15"/>',
  upload: '<path d="M12 16V5M7 9.5l5-5 5 5"/><path d="M4.5 20h15"/>',
  copy:
    '<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M15.5 8.5V5.5a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/>',
};

export function icon(name, { size = 24, stroke = 2, cls = '' } = {}) {
  const body = paths[name] || paths.custom;
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

// Icons the user can choose for a custom habit.
export const pickableIcons = [
  'custom', 'smoking', 'vaping', 'alcohol', 'sugar', 'soda', 'fastfood', 'coffee',
  'social', 'gaming', 'gambling', 'porn', 'weed', 'nails', 'shopping', 'snooze',
  'swearing', 'binge', 'skull', 'pill', 'flame', 'heart', 'moon', 'money',
];
