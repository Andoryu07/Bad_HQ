export const SEC = 1000;
export const MIN = 60 * SEC;
export const HOUR = 60 * MIN;
export const DAY = 24 * HOUR;
export const WEEK = 7 * DAY;

// Each milestone reached raises the habit's "containment level".
export const milestones = [
  { ms: HOUR, label: 'First hour', short: '1H', rank: 'Intake' },
  { ms: 12 * HOUR, label: 'Half a day', short: '12H', rank: 'Holding cell' },
  { ms: DAY, label: 'One day', short: '1D', rank: 'Locked in' },
  { ms: 3 * DAY, label: 'Three days', short: '3D', rank: 'Detox wing' },
  { ms: WEEK, label: 'One week', short: '1W', rank: 'Low security' },
  { ms: 2 * WEEK, label: 'Two weeks', short: '2W', rank: 'Medium security' },
  { ms: 30 * DAY, label: 'One month', short: '1M', rank: 'High security' },
  { ms: 90 * DAY, label: 'Three months', short: '3M', rank: 'Maximum security' },
  { ms: 180 * DAY, label: 'Half a year', short: '6M', rank: 'Solitary' },
  { ms: 365 * DAY, label: 'One year', short: '1Y', rank: 'The Vault' },
  { ms: 2 * 365 * DAY, label: 'Two years', short: '2Y', rank: 'Deep Vault' },
  { ms: 5 * 365 * DAY, label: 'Five years', short: '5Y', rank: 'Buried' },
  { ms: 10 * 365 * DAY, label: 'Ten years', short: '10Y', rank: 'Forgotten' },
];

export function elapsed(habit, now = Date.now()) {
  return Math.max(0, now - habit.start);
}

// All clean time since the habit was booked: the current streak plus the ones that
// ended in a slip-up. Dates can be moved back by hand, so overlaps count only once.
export function cleanTime(habit, now = Date.now()) {
  const spans = habit.relapses.map((r) => [r.at - r.streakMs, r.at]);
  if (now > habit.start) spans.push([habit.start, now]);
  spans.sort((a, b) => a[0] - b[0]);
  let total = habit.olderCleanMs;
  let end = -Infinity;
  for (const [from, to] of spans) {
    if (to <= end) continue;
    total += to - Math.max(from, end);
    end = to;
  }
  return total;
}

export function split(ms) {
  const total = Math.floor(ms / SEC);
  return {
    d: Math.floor(total / 86400),
    h: Math.floor((total % 86400) / 3600),
    m: Math.floor((total % 3600) / 60),
    s: total % 60,
  };
}

export const pad = (n) => String(n).padStart(2, '0');

// Short human text: "12d 4h", "3h 12m", "45s"
export function shortDuration(ms) {
  const { d, h, m, s } = split(ms);
  if (d >= 365) {
    const y = Math.floor(d / 365);
    return `${y}y ${d % 365}d`;
  }
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function progress(ms) {
  let level = 0;
  for (const m of milestones) if (ms >= m.ms) level++;
  const prev = level > 0 ? milestones[level - 1] : null;
  const next = milestones[level] || null;
  const from = prev ? prev.ms : 0;
  const pct = next ? Math.min(1, (ms - from) / (next.ms - from)) : 1;
  return { level, prev, next, pct, rank: prev ? prev.rank : 'Booking' };
}

export function savings(habit, ms) {
  const weeks = ms / WEEK;
  return {
    money: habit.moneyPerWeek * weeks,
    minutes: habit.minutesPerWeek * weeks,
    avoided: habit.perWeek * weeks,
  };
}

const fmtCache = new Map();
export function money(amount, currency) {
  const digits = Math.abs(amount) < 100 ? 2 : 0;
  const key = currency + digits;
  if (!fmtCache.has(key)) {
    try {
      fmtCache.set(
        key,
        new Intl.NumberFormat(undefined, {
          style: 'currency',
          currency,
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        }),
      );
    } catch {
      fmtCache.set(key, { format: (n) => `${n.toFixed(digits)} ${currency}` });
    }
  }
  return fmtCache.get(key).format(amount);
}

// Minutes -> "3d 4h" / "5h 20m" / "12m"
export function minutesText(min) {
  const total = Math.floor(min);
  const d = Math.floor(total / 1440);
  const h = Math.floor((total % 1440) / 60);
  const m = total % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  return `${m}m`;
}

export function countText(n) {
  if (n < 10) return n.toFixed(1).replace(/\.0$/, '');
  return Math.floor(n).toLocaleString();
}
