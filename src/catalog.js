// Premade habit categories. Each one comes with its own icon, colour,
// and a nickname used for the "case file" look of the app.

export const palette = {
  tomato: '#FF6A45',
  lime: '#C6F432',
  cobalt: '#7B93FF',
  sun: '#FFCB2E',
  bubble: '#FF8FD6',
  mint: '#43E2AE',
  violet: '#B79BFF',
  sky: '#6FD0FF',
  orange: '#FFA03A',
  latte: '#E2B07E',
};

export const paletteList = Object.values(palette);

export const categories = [
  { id: 'smoking', name: 'Smoking', icon: 'smoking', color: palette.tomato, alias: 'The Ashtray' },
  { id: 'vaping', name: 'Vaping', icon: 'vaping', color: palette.sky, alias: 'The Cloud' },
  { id: 'alcohol', name: 'Alcohol', icon: 'alcohol', color: palette.violet, alias: 'The Bottle' },
  { id: 'sugar', name: 'Sweets & sugar', icon: 'sugar', color: palette.bubble, alias: 'The Sugar Rush' },
  { id: 'soda', name: 'Soda', icon: 'soda', color: palette.orange, alias: 'The Fizz' },
  { id: 'fastfood', name: 'Fast food', icon: 'fastfood', color: palette.sun, alias: 'The Drive-Thru' },
  { id: 'coffee', name: 'Caffeine', icon: 'coffee', color: palette.latte, alias: 'The Jitters' },
  { id: 'social', name: 'Social media', icon: 'social', color: palette.cobalt, alias: 'The Feed' },
  { id: 'gaming', name: 'Gaming', icon: 'gaming', color: palette.mint, alias: 'The Grind' },
  { id: 'gambling', name: 'Gambling', icon: 'gambling', color: palette.lime, alias: 'The House' },
  { id: 'porn', name: 'Porn', icon: 'porn', color: palette.bubble, alias: 'The Tab' },
  { id: 'weed', name: 'Cannabis', icon: 'weed', color: palette.mint, alias: 'The Green' },
  { id: 'nails', name: 'Nail biting', icon: 'nails', color: palette.sun, alias: 'The Nibbler' },
  { id: 'shopping', name: 'Impulse shopping', icon: 'shopping', color: palette.violet, alias: 'The Cart' },
  { id: 'snooze', name: 'Snoozing', icon: 'snooze', color: palette.sky, alias: 'The Snooze' },
  { id: 'swearing', name: 'Swearing', icon: 'swearing', color: palette.tomato, alias: 'The Potty Mouth' },
  { id: 'binge', name: 'Binge watching', icon: 'binge', color: palette.cobalt, alias: 'The Autoplay' },
  { id: 'custom', name: 'Something else', icon: 'custom', color: palette.lime, alias: 'The Unknown' },
];

export function getCategory(id) {
  return categories.find((c) => c.id === id) || categories[categories.length - 1];
}
