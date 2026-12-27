import { getState } from '../store.js';
import { getCategory } from '../catalog.js';
import { icon } from '../icons.js';
import { esc } from '../ui.js';
import { elapsed, cleanTime, split, pad, progress, savings, money, minutesText, countText } from '../stats.js';

function clockHtml(ms) {
  const { d, h, m, s } = split(ms);
  return `<span>${d}<u>d</u></span><span>${pad(h)}<u>h</u></span><span>${pad(m)}<u>m</u></span><span>${pad(s)}<u>s</u></span>`;
}

function caseNumber(index) {
  return String(index + 1).padStart(3, '0');
}

function liveHtml(h, currency, now) {
  const ms = elapsed(h, now);
  const pr = progress(ms);
  const sv = savings(h, cleanTime(h, now));
  const chips = [];
  if (h.moneyPerWeek > 0) chips.push(`${icon('money', { size: 16 })}<b>${esc(money(sv.money, currency))}</b>`);
  if (h.minutesPerWeek > 0) chips.push(`${icon('clock', { size: 16 })}<b>${minutesText(sv.minutes)}</b>`);
  if (h.perWeek > 0) chips.push(`${icon('check', { size: 16 })}<b>${countText(sv.avoided)}×</b>`);

  return `
    <div class="case-clock mono" aria-label="Clean time">${clockHtml(ms)}</div>
    <div class="bar ${pr.pct >= 1 ? 'full' : ''}"><i style="--p:${pr.pct.toFixed(4)}"></i></div>
    <div class="case-next label">
      <span>${pr.next ? `Next: ${pr.next.label}` : 'All levels cleared'}</span>
      <span>${Math.floor(pr.pct * 100)}%</span>
    </div>
    ${chips.length ? `<div class="case-chips">${chips.map((c) => `<span>${c}</span>`).join('')}</div>` : ''}`;
}

function levelHtml(h, now) {
  const pr = progress(elapsed(h, now));
  return `<small>LVL</small><b>${pr.level}</b>`;
}

export function totals(habits, now) {
  let moneySaved = 0;
  let minutes = 0;
  let avoided = 0;
  for (const h of habits) {
    const sv = savings(h, cleanTime(h, now));
    moneySaved += sv.money;
    minutes += sv.minutes;
    avoided += sv.avoided;
  }
  return { moneySaved, minutes, avoided };
}

function ledgerHtml(habits, currency, now) {
  const t = totals(habits, now);
  return `
    <div class="ledger-cell big"><span class="label">Saved so far</span><b class="mono">${esc(money(t.moneySaved, currency))}</b></div>
    <div class="ledger-cell"><span class="label">Reclaimed</span><b class="mono">${minutesText(t.minutes)}</b></div>
    <div class="ledger-cell"><span class="label">Resisted</span><b class="mono">${countText(t.avoided)}×</b></div>`;
}

export function homeView(root) {
  const { habits, settings } = getState();
  const now = Date.now();
  const today = new Date().toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });

  root.innerHTML = `
    <header class="hq-head">
      <div class="hq-logo" aria-label="Bad HQ">
        <span class="bad">Bad</span><span class="hq">HQ</span>
      </div>
      <p class="label">Containment unit for bad habits · ${esc(today)}</p>
    </header>

    ${
      habits.length
        ? `
      <section class="ledger box" aria-label="Totals">${ledgerHtml(habits, settings.currency, now)}</section>

      <div class="section-head"><span class="label">Locked up · ${String(habits.length).padStart(2, '0')}</span></div>

      <div class="cases">
        ${habits
          .map((h, i) => {
            const cat = getCategory(h.category);
            return `
          <a class="case box accent-shadow" href="#/habit/${esc(h.id)}" data-id="${esc(h.id)}" style="--accent:${esc(h.color)}">
            <span class="case-tab mono">Case ${caseNumber(i)} · ${esc(cat.id === 'custom' ? 'Unknown' : cat.alias)}</span>
            <div class="case-top">
              <span class="badge">${icon(h.icon, { size: 30 })}</span>
              <div class="case-name">
                <h3>${esc(h.name)}</h3>
                <span class="label">Clean for</span>
              </div>
              <span class="lvl" data-level>${levelHtml(h, now)}</span>
            </div>
            <div data-live>${liveHtml(h, settings.currency, now)}</div>
          </a>`;
          })
          .join('')}
      </div>`
        : `
      <section class="empty box hatch">
        <span class="stamp">Cells empty</span>
        <h2>Nothing locked up yet.</h2>
        <p>Pick a bad habit, tell HQ when you last gave in, and watch the clean time pile up.</p>
        <a class="btn primary" href="#/new">${icon('plus')} Book a habit</a>
      </section>`
    }`;

  const ledger = root.querySelector('.ledger');

  return {
    tick() {
      const state = getState();
      const t = Date.now();
      if (ledger) ledger.innerHTML = ledgerHtml(state.habits, state.settings.currency, t);
      root.querySelectorAll('.case').forEach((el) => {
        const h = state.habits.find((x) => x.id === el.dataset.id);
        if (!h) return;
        el.querySelector('[data-live]').innerHTML = liveHtml(h, state.settings.currency, t);
        el.querySelector('[data-level]').innerHTML = levelHtml(h, t);
      });
    },
  };
}
