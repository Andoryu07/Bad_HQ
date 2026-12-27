import { getState, getHabit, relapse, deleteHabit } from '../store.js';
import { getCategory } from '../catalog.js';
import { icon } from '../icons.js';
import { esc, modal, confirm, toast, toLocalInput, fromLocalInput } from '../ui.js';
import { go, back } from '../router.js';
import {
  elapsed,
  cleanTime,
  split,
  pad,
  progress,
  savings,
  money,
  minutesText,
  countText,
  shortDuration,
  milestones,
} from '../stats.js';

const UNITS = [
  ['d', 'Days'],
  ['h', 'Hours'],
  ['m', 'Mins'],
  ['s', 'Secs'],
];

function odoValues(ms) {
  const t = split(ms);
  return { d: String(t.d).padStart(2, '0'), h: pad(t.h), m: pad(t.m), s: pad(t.s) };
}

function digitsHtml(str) {
  return [...str].map((c) => `<span class="dg">${c}</span>`).join('');
}

// Only the digits that changed get replaced, so they can roll in.
function updateDigits(el, str) {
  const spans = el.children;
  if (spans.length !== str.length) {
    el.innerHTML = digitsHtml(str);
    return;
  }
  [...str].forEach((c, i) => {
    if (spans[i].textContent !== c) {
      const n = document.createElement('span');
      n.className = 'dg roll';
      n.textContent = c;
      el.replaceChild(n, spans[i]);
    }
  });
}

function statsHtml(h, currency, ms) {
  const sv = savings(h, cleanTime(h));
  const best = Math.max(h.bestStreakMs, ms);
  const cells = [
    ['money', 'Money saved', h.moneyPerWeek > 0 ? money(sv.money, currency) : '—'],
    ['clock', 'Time reclaimed', h.minutesPerWeek > 0 ? minutesText(sv.minutes) : '—'],
    ['check', 'Times resisted', h.perWeek > 0 ? countText(sv.avoided) : '—'],
    ['trophy', 'Best streak', shortDuration(best)],
  ];
  return cells
    .map(
      ([ic, label, value]) => `
      <div class="stat box">
        <span class="stat-ic">${icon(ic, { size: 18 })}</span>
        <span class="label">${label}</span>
        <b class="mono">${esc(value)}</b>
      </div>`,
    )
    .join('');
}

const STAT_SIZE = 21; // px, same as .stat b in detail.css

// Shrinks values that are too long for their box. Measured rather than done in CSS,
// so it also holds when the phone's own text size is turned up.
function fitStats(el) {
  for (const b of el.querySelectorAll('.stat b')) {
    if (b.scrollWidth > b.clientWidth) {
      b.style.fontSize = `${(STAT_SIZE * (b.clientWidth - 1)) / b.scrollWidth}px`;
    }
  }
}

function nextHtml(ms) {
  const pr = progress(ms);
  if (!pr.next) {
    return `<div class="next-head"><span class="label">Every level cleared</span><span class="label">100%</span></div>
      <div class="bar full"><i style="--p:1"></i></div>`;
  }
  return `
    <div class="next-head">
      <span class="label">Next: <b>${pr.next.label}</b> in ${shortDuration(pr.next.ms - ms)}</span>
      <span class="label">${Math.floor(pr.pct * 100)}%</span>
    </div>
    <div class="bar"><i style="--p:${pr.pct.toFixed(4)}"></i></div>`;
}

function ladderHtml(ms) {
  const pr = progress(ms);
  return milestones
    .map((m, i) => {
      const done = ms >= m.ms;
      const isNext = i === pr.level;
      return `
      <li class="rung ${done ? 'done' : ''} ${isNext ? 'next' : ''}">
        <span class="rung-code mono">${m.short}</span>
        <div class="rung-text">
          <b>${m.label}</b>
          <span class="label">Lvl ${i + 1} · ${m.rank}</span>
        </div>
        ${
          done
            ? '<span class="stamp">Cleared</span>'
            : isNext
              ? `<span class="rung-eta mono">${shortDuration(m.ms - ms)}</span>`
              : `<span class="rung-lock">${icon('lock', { size: 18 })}</span>`
        }
      </li>`;
    })
    .join('');
}

export function detailView(root, id) {
  const habit = getHabit(id);
  if (!habit) {
    back('/');
    return;
  }
  const { settings, habits } = getState();
  const cat = getCategory(habit.category);
  const index = habits.indexOf(habit);
  const ms = elapsed(habit);
  const pr = progress(ms);
  const vals = odoValues(ms);

  root.innerHTML = `
    <div class="topbar">
      <button class="icon-btn" data-back aria-label="Back">${icon('back')}</button>
      <div class="title"><span class="label">Case ${String(index + 1).padStart(3, '0')}</span><b>Case file</b></div>
      <a class="icon-btn" href="#/habit/${esc(habit.id)}/edit" aria-label="Edit">${icon('edit')}</a>
    </div>

    <div class="detail" style="--accent:${esc(habit.color)}">
      <section class="dossier box accent-shadow hatch">
        <span class="badge big">${icon(habit.icon, { size: 46 })}</span>
        <div class="dossier-text">
          <span class="label">${esc(cat.id === 'custom' ? 'Unknown subject' : cat.alias)}</span>
          <h1>${esc(habit.name)}</h1>
        </div>
        <span class="stamp dossier-stamp" data-rank>Lvl ${pr.level} · ${esc(pr.rank)}</span>
      </section>

      <div class="section-head"><span class="label">Clean for</span></div>
      <div class="odo" role="timer" aria-label="Clean time">
        ${UNITS.map(
          ([u, label]) => `
          <div class="odo-cell box">
            <b class="mono" data-u="${u}">${digitsHtml(vals[u])}</b>
            <span class="label">${label}</span>
          </div>`,
        ).join('')}
      </div>
      <p class="since label">Since ${esc(new Date(habit.start).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' }))}</p>

      <div class="next" data-next>${nextHtml(ms)}</div>

      <div class="stats" data-stats>${statsHtml(habit, settings.currency, ms)}</div>

      ${
        habit.reason
          ? `<figure class="note"><span class="label">Why I quit</span><blockquote>${esc(habit.reason)}</blockquote></figure>`
          : ''
      }

      <div class="section-head"><span class="label">Security levels</span></div>
      <ol class="ladder box" data-ladder>${ladderHtml(ms)}</ol>

      ${
        habit.relapses.length
          ? `
        <div class="section-head"><span class="label">Incident log · ${habit.relapses.length}</span></div>
        <ul class="log box">
          ${habit.relapses
            .slice()
            .reverse()
            .slice(0, 12)
            .map(
              (r) => `
            <li>
              <span class="mono">${esc(new Date(r.at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }))}</span>
              <span class="log-streak">ended a ${shortDuration(r.streakMs)} streak</span>
              ${r.note ? `<em>${esc(r.note)}</em>` : ''}
            </li>`,
            )
            .join('')}
        </ul>`
          : ''
      }

      <div class="detail-actions">
        <button class="btn danger wide" data-relapse>${icon('reset', { size: 20 })} I slipped up</button>
        <button class="btn ghost wide" data-delete>${icon('trash', { size: 20 })} Close this case</button>
      </div>
    </div>`;

  root.querySelector('[data-back]').onclick = () => back('/');

  root.querySelector('[data-relapse]').onclick = async () => {
    const res = await modal({
      title: 'Incident report',
      text: 'It happens. Log it, reset the clock, and go again. Your best streak and savings are kept.',
      accent: habit.color,
      body: `
        <label class="field"><span class="label">When did it happen?</span>
          <input class="input" name="at" type="datetime-local" value="${toLocalInput(Date.now())}" max="${toLocalInput(Date.now())}" /></label>
        <label class="field"><span class="label">What triggered it? (optional)</span>
          <input class="input" name="note" maxlength="200" placeholder="Stress, party, boredom..." /></label>`,
      actions: [
        { label: 'Cancel', value: false, cls: 'ghost' },
        { label: 'Reset clock', value: true, cls: 'danger' },
      ],
    });
    if (!res || !res.value) return;
    const at = fromLocalInput(res.sheet.querySelector('[name=at]').value);
    const note = res.sheet.querySelector('[name=note]').value.trim();
    const streak = shortDuration(Math.max(0, Math.min(at, Date.now()) - getHabit(id).start));
    relapse(id, at, note);
    toast(`Logged. You held out ${streak}. Again.`);
  };

  root.querySelector('[data-delete]').onclick = async () => {
    const ok = await confirm('Close this case?', `"${habit.name}" and its whole history will be deleted from this device. This cannot be undone.`, {
      yes: 'Delete',
      danger: true,
    });
    if (ok) {
      deleteHabit(id);
      toast('Case closed');
    }
  };

  const odo = {};
  root.querySelectorAll('[data-u]').forEach((el) => (odo[el.dataset.u] = el));
  const nextEl = root.querySelector('[data-next]');
  const statsEl = root.querySelector('[data-stats]');
  const ladderEl = root.querySelector('[data-ladder]');
  const rankEl = root.querySelector('[data-rank]');
  let lastLevel = pr.level;
  fitStats(statsEl);

  return {
    tick() {
      const h = getHabit(id);
      if (!h) return;
      const t = elapsed(h);
      const v = odoValues(t);
      for (const u in odo) updateDigits(odo[u], v[u]);
      nextEl.innerHTML = nextHtml(t);
      statsEl.innerHTML = statsHtml(h, getState().settings.currency, t);
      fitStats(statsEl);
      const p = progress(t);
      if (p.level !== lastLevel) {
        lastLevel = p.level;
        ladderEl.innerHTML = ladderHtml(t);
        rankEl.textContent = `Lvl ${p.level} · ${p.rank}`;
        toast(`Level up: ${p.prev ? p.prev.label : ''} clean!`);
      } else {
        // keep the "next" ETA fresh
        const eta = ladderEl.querySelector('.rung.next .rung-eta');
        if (eta && p.next) eta.textContent = shortDuration(p.next.ms - t);
      }
    },
  };
}
