// All data lives on the device in localStorage. Nothing is sent anywhere.

const KEY = 'badhq:v1';

const defaultSettings = {
  currency: guessCurrency(),
  theme: 'auto', // auto | light | dark
};

function guessCurrency() {
  const lang = (typeof navigator !== 'undefined' && navigator.language) || 'en-US';
  const map = {
    cs: 'CZK', sk: 'EUR', de: 'EUR', fr: 'EUR', es: 'EUR', it: 'EUR', nl: 'EUR', fi: 'EUR',
    pt: 'EUR', pl: 'PLN', hu: 'HUF', sv: 'SEK', da: 'DKK', nb: 'NOK', ja: 'JPY',
    'en-GB': 'GBP', 'en-CA': 'CAD', 'en-AU': 'AUD', 'en-IN': 'INR', 'pt-BR': 'BRL',
  };
  return map[lang] || map[lang.split('-')[0]] || 'USD';
}

function emptyState() {
  return { version: 1, settings: { ...defaultSettings }, habits: [] };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    return normalize(JSON.parse(raw));
  } catch {
    return emptyState();
  }
}

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

const MAX_RELAPSES = 200;

function normalizeHabit(h) {
  const now = Date.now();
  const relapses = (Array.isArray(h.relapses) ? h.relapses : []).map((r) => ({
    at: num(r.at, now),
    streakMs: num(r.streakMs),
    note: String(r.note || '').slice(0, 200),
  }));
  // Slip-ups too old for the log still count towards the lifetime savings.
  const dropped = relapses.slice(0, -MAX_RELAPSES);
  return {
    id: String(h.id || uid()),
    category: String(h.category || 'custom'),
    name: String(h.name || 'Unnamed habit').slice(0, 60),
    icon: String(h.icon || 'custom'),
    color: String(h.color || '#C6F432'),
    start: num(h.start, now),
    createdAt: num(h.createdAt, now),
    perWeek: num(h.perWeek),
    moneyPerWeek: num(h.moneyPerWeek),
    minutesPerWeek: num(h.minutesPerWeek),
    reason: String(h.reason || '').slice(0, 500),
    bestStreakMs: num(h.bestStreakMs),
    olderCleanMs: dropped.reduce((sum, r) => sum + r.streakMs, num(h.olderCleanMs)),
    relapses: relapses.slice(-MAX_RELAPSES),
  };
}

function normalize(data) {
  if (!data || typeof data !== 'object') return emptyState();
  return {
    version: 1,
    settings: { ...defaultSettings, ...(data.settings || {}) },
    habits: Array.isArray(data.habits) ? data.habits.map(normalizeHabit) : [],
  };
}

let state = load();
const listeners = new Set();

function commit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Could not save data', err);
  }
  listeners.forEach((fn) => fn(state));
}

export function uid() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

export function getState() {
  return state;
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getHabit(id) {
  return state.habits.find((h) => h.id === id);
}

export function addHabit(data) {
  const habit = normalizeHabit({ ...data, id: uid(), createdAt: Date.now() });
  state = { ...state, habits: [...state.habits, habit] };
  commit();
  return habit;
}

export function updateHabit(id, patch) {
  state = {
    ...state,
    habits: state.habits.map((h) => (h.id === id ? normalizeHabit({ ...h, ...patch, id }) : h)),
  };
  commit();
}

export function deleteHabit(id) {
  state = { ...state, habits: state.habits.filter((h) => h.id !== id) };
  commit();
}

// Log a slip-up: the current streak is saved to history and the clock restarts.
export function relapse(id, at = Date.now(), note = '') {
  const h = getHabit(id);
  if (!h) return;
  const when = Math.max(Math.min(at, Date.now()), 0);
  const streakMs = Math.max(0, when - h.start);
  updateHabit(id, {
    start: when,
    bestStreakMs: Math.max(h.bestStreakMs, streakMs),
    relapses: [...h.relapses, { at: when, streakMs, note }],
  });
}

export function updateSettings(patch) {
  state = { ...state, settings: { ...state.settings, ...patch } };
  commit();
}

export function exportData() {
  return JSON.stringify({ app: 'bad-hq', exportedAt: new Date().toISOString(), ...state }, null, 2);
}

// Replaces everything with the contents of a backup. Throws on bad input.
export function importData(text) {
  const data = JSON.parse(text);
  if (!data || !Array.isArray(data.habits)) throw new Error('This does not look like a Bad HQ backup.');
  state = normalize(data);
  commit();
  return state.habits.length;
}

export function wipeAll() {
  state = emptyState();
  commit();
}
