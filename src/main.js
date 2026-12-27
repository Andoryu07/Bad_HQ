import '@fontsource-variable/bricolage-grotesque/standard.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import './styles/base.css';
import './styles/components.css';
import './styles/home.css';
import './styles/form.css';
import './styles/detail.css';
import './styles/settings.css';

import { getState, subscribe } from './store.js';
import { setRoutes, startRouter, match, currentPath, go } from './router.js';
import { setupSwipe } from './swipe.js';
import { closeModal } from './ui.js';
import { icon } from './icons.js';
import { homeView } from './views/home.js';
import { newHabitView, editHabitView } from './views/form.js';
import { detailView } from './views/detail.js';
import { settingsView } from './views/settings.js';
import { setupOffline } from './pwa.js';
import { syncSystemBars, setupBackButton, setupHabitLinks } from './native.js';
import { setupWidgets } from './widgets.js';

const app = document.getElementById('app');
app.innerHTML = `<main class="shell"></main><nav class="dock" aria-label="Main"></nav>`;
const shell = app.querySelector('.shell');
const dock = app.querySelector('.dock');

setRoutes(
  [
    [/^\/$/, homeView, { dock: 'home' }],
    [/^\/new$/, newHabitView, { form: true }],
    [/^\/habit\/([\w-]+)$/, detailView],
    [/^\/habit\/([\w-]+)\/edit$/, editHabitView, { form: true }],
    [/^\/settings$/, settingsView, { dock: 'settings' }],
  ],
  render,
);

let current = null;
let lastPath = null;
let slide = ''; // set while a swipe opens the next screen

function render() {
  closeModal();
  const path = currentPath();
  const found = match(path) || match('/');
  const samePath = path === lastPath;
  const scroll = window.scrollY;

  shell.innerHTML = '<div class="view"></div>';
  const view = shell.firstElementChild;
  if (samePath) view.style.animation = 'none';
  else if (slide) view.classList.add(slide);
  current = found.view(view, ...found.params) || null;

  renderDock(found.opts.dock);
  if (samePath) window.scrollTo(0, scroll);
  else window.scrollTo(0, 0);
  lastPath = path;
}

function renderDock(active) {
  if (!active) {
    dock.hidden = true;
    return;
  }
  dock.hidden = false;
  dock.innerHTML = `
    <a href="#/" class="${active === 'home' ? 'on' : ''}">${icon('home', { size: 20 })}HQ</a>
    <a href="#/new" class="add" aria-label="Book a new habit">${icon('plus', { size: 30, stroke: 3 })}</a>
    <a href="#/settings" class="${active === 'settings' ? 'on' : ''}">${icon('gear', { size: 20 })}Setup</a>`;
}

// Swipe between the sections, in the same order as the dock.
const sections = ['/', '/new', '/settings'];
setupSwipe((step) => {
  const at = sections.indexOf(currentPath());
  const to = sections[at + step];
  // Not while filling in a new habit: the answers would be lost.
  if (at < 0 || !to || shell.querySelector('form')) return;
  slide = step > 0 ? 'from-right' : 'from-left';
  go(to);
  slide = '';
});

// Theme: follow the phone unless the user picked one.
const media = window.matchMedia('(prefers-color-scheme: dark)');
function applyTheme() {
  const pref = getState().settings.theme;
  const dark = pref === 'dark' || (pref === 'auto' && media.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = dark ? '#13120f' : '#f3eee3';
  syncSystemBars(dark);
}
media.addEventListener('change', applyTheme);
applyTheme();

// Re-render when data changes (but not while the user is typing in a form).
subscribe(() => {
  applyTheme();
  if (!match()?.opts.form) render();
});

// Live clocks.
setInterval(() => {
  if (current && current.tick && document.visibilityState === 'visible') current.tick();
}, 1000);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible' && current && current.tick) current.tick();
});

startRouter();
setupOffline();
setupBackButton(closeModal);
setupHabitLinks(closeModal);
setupWidgets();
