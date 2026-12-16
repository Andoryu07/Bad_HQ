import { getState, getHabit, addHabit, updateHabit } from '../store.js';
import { categories, getCategory, paletteList } from '../catalog.js';
import { icon, pickableIcons } from '../icons.js';
import { esc, toast, toLocalInput, fromLocalInput } from '../ui.js';
import { go, back } from '../router.js';
import { money, minutesText, countText, DAY, WEEK } from '../stats.js';

const topbar = (title, sub) => `
  <div class="topbar">
    <button class="icon-btn" data-back aria-label="Back">${icon('back')}</button>
    <div class="title"><span class="label">${esc(sub)}</span><b>${esc(title)}</b></div>
    <span class="spacer"></span>
  </div>`;

// ---------- Step 1: choose what to quit ----------
function pickerView(root, onPick) {
  root.innerHTML = `
    ${topbar('Book a habit', 'Step 1 of 2')}
    <p class="intro">What are we locking up? Pick a file, or start a blank one.</p>
    <div class="cat-grid">
      ${categories
        .map(
          (c, i) => `
        <button class="cat box accent-shadow" data-cat="${c.id}" style="--accent:${c.color};--i:${i}">
          <span class="badge">${icon(c.icon, { size: 28 })}</span>
          <span class="cat-name">${esc(c.name)}</span>
        </button>`,
        )
        .join('')}
    </div>`;
  root.querySelector('[data-back]').onclick = () => back('/');
  root.querySelectorAll('[data-cat]').forEach((b) => {
    b.onclick = () => onPick(b.dataset.cat);
  });
}

// ---------- Step 2: the questions ----------
function stepper(name, value, step = 1) {
  return `
    <div class="stepper" data-step="${step}">
      <button type="button" data-dec aria-label="Less">−</button>
      <input name="${name}" type="number" inputmode="decimal" min="0" step="any" value="${value}" />
      <button type="button" data-inc aria-label="More">+</button>
    </div>`;
}

function formView(root, { habit, categoryId, onChangeCategory }) {
  const { settings } = getState();
  const isEdit = !!habit;
  const cat = getCategory(habit ? habit.category : categoryId);
  const draft = habit
    ? { ...habit }
    : {
        category: cat.id,
        name: cat.id === 'custom' ? '' : cat.name,
        icon: cat.icon,
        color: cat.color,
        start: Date.now(),
        perWeek: 0,
        moneyPerWeek: 0,
        minutesPerWeek: 0,
        reason: '',
      };

  const hours = Math.floor(draft.minutesPerWeek / 60);
  const mins = Math.round(draft.minutesPerWeek % 60);

  root.innerHTML = `
    ${topbar(isEdit ? 'Edit case' : 'Book a habit', isEdit ? 'Case file' : 'Step 2 of 2')}
    <form class="habit-form" novalidate style="--accent:${esc(draft.color)}">
      <div class="preview box accent-shadow hatch">
        <span class="badge" data-preview-icon>${icon(draft.icon, { size: 34 })}</span>
        <div class="preview-text">
          <span class="label">${esc(cat.id === 'custom' ? 'Unknown subject' : cat.alias)}</span>
          <b data-preview-name>${esc(draft.name || 'Name it')}</b>
        </div>
        ${isEdit ? '' : `<button type="button" class="swap" data-swap aria-label="Change type">${icon('repeat', { size: 20 })}</button>`}
      </div>

      <label class="field">
        <span class="label">What are you quitting?</span>
        <input class="input" name="name" maxlength="60" autocomplete="off" placeholder="e.g. Late-night snacking" value="${esc(draft.name)}" />
      </label>

      <label class="field">
        <span class="label">Last time you did it</span>
        <input class="input" name="start" type="datetime-local" value="${toLocalInput(draft.start)}" max="${toLocalInput(Date.now())}" />
      </label>
      <div class="quick">
        <button type="button" data-ago="0">Just now</button>
        <button type="button" data-ago="${DAY}">Yesterday</button>
        <button type="button" data-ago="${WEEK}">A week ago</button>
        <button type="button" data-ago="${30 * DAY}">A month ago</button>
      </div>

      <div class="q-head"><span class="q-num mono">Q1</span><span>How many times a week do you do it?</span></div>
      ${stepper('perWeek', draft.perWeek)}

      <div class="q-head"><span class="q-num mono">Q2</span><span>How much money does it cost you a week?</span></div>
      <div class="input-wrap">
        <input class="input mono" name="moneyPerWeek" type="number" inputmode="decimal" min="0" step="any" value="${draft.moneyPerWeek || ''}" placeholder="0" />
        <span class="suffix">${esc(settings.currency)}</span>
      </div>

      <div class="q-head"><span class="q-num mono">Q3</span><span>How much time does it eat a week?</span></div>
      <div class="two">
        <div class="input-wrap">
          <input class="input mono" name="hours" type="number" inputmode="numeric" min="0" step="1" value="${hours || ''}" placeholder="0" />
          <span class="suffix">hrs</span>
        </div>
        <div class="input-wrap">
          <input class="input mono" name="minutes" type="number" inputmode="numeric" min="0" max="59" step="1" value="${mins || ''}" placeholder="0" />
          <span class="suffix">min</span>
        </div>
      </div>

      <div class="estimate box" data-estimate></div>

      <label class="field">
        <span class="label">Why are you quitting? (shown on the case file)</span>
        <textarea class="input" name="reason" maxlength="500" placeholder="Write it to your future self...">${esc(draft.reason)}</textarea>
      </label>

      <div class="field">
        <span class="label">Mugshot</span>
        <div class="icon-pick">
          ${pickableIcons
            .map(
              (n) =>
                `<button type="button" data-icon="${n}" class="${n === draft.icon ? 'on' : ''}" aria-label="${n}">${icon(n, { size: 24 })}</button>`,
            )
            .join('')}
        </div>
      </div>

      <div class="field">
        <span class="label">Colour</span>
        <div class="swatches">
          ${paletteList
            .map(
              (c) =>
                `<button type="button" data-color="${c}" class="${c.toLowerCase() === draft.color.toLowerCase() ? 'on' : ''}" style="background:${c}" aria-label="Colour ${c}"></button>`,
            )
            .join('')}
        </div>
      </div>

      <button class="btn primary wide big-submit" type="submit">${icon(isEdit ? 'check' : 'lock', { size: 22 })}${isEdit ? 'Save changes' : 'Lock it up'}</button>
    </form>`;

  const form = root.querySelector('form');
  const f = form.elements;

  const readNum = (el) => {
    const n = parseFloat(String(el.value).replace(',', '.'));
    return Number.isFinite(n) && n > 0 ? n : 0;
  };

  const collect = () => ({
    name: f.name.value.trim(),
    start: Math.min(fromLocalInput(f.start.value), Date.now()),
    perWeek: readNum(f.perWeek),
    moneyPerWeek: readNum(f.moneyPerWeek),
    minutesPerWeek: Math.round(readNum(f.hours) * 60 + Math.min(readNum(f.minutes), 59)),
    reason: f.reason.value.trim(),
    icon: draft.icon,
    color: draft.color,
  });

  const estimate = root.querySelector('[data-estimate]');
  const updateEstimate = () => {
    const d = collect();
    const yearWeeks = 365 / 7;
    const parts = [];
    if (d.moneyPerWeek) parts.push(`<b>${esc(money(d.moneyPerWeek * yearWeeks, settings.currency))}</b>`);
    if (d.minutesPerWeek) parts.push(`<b>${minutesText(d.minutesPerWeek * yearWeeks)}</b> of your life`);
    if (d.perWeek) parts.push(`<b>${countText(d.perWeek * yearWeeks)}</b> times you won't give in`);
    estimate.innerHTML = parts.length
      ? `<span class="label">One clean year is worth</span><p>${parts.join(' + ')}.</p>`
      : `<span class="label">Estimate</span><p>Answer the questions above to see what a clean year is worth.</p>`;
    root.querySelector('[data-preview-name]').textContent = d.name || 'Name it';
  };

  form.addEventListener('input', updateEstimate);
  updateEstimate();

  root.querySelector('[data-back]').onclick = () => back(isEdit ? `/habit/${habit.id}` : '/');
  const swap = root.querySelector('[data-swap]');
  if (swap) swap.onclick = onChangeCategory;

  root.querySelectorAll('.stepper').forEach((s) => {
    const input = s.querySelector('input');
    const bump = (dir) => {
      const v = Math.max(0, Math.round((readNum(input) + dir) * 10) / 10);
      input.value = v;
      updateEstimate();
    };
    s.querySelector('[data-dec]').onclick = () => bump(-1);
    s.querySelector('[data-inc]').onclick = () => bump(1);
  });

  root.querySelectorAll('[data-ago]').forEach((b) => {
    b.onclick = () => {
      f.start.value = toLocalInput(Date.now() - Number(b.dataset.ago));
    };
  });

  root.querySelectorAll('[data-icon]').forEach((b) => {
    b.onclick = () => {
      draft.icon = b.dataset.icon;
      root.querySelectorAll('[data-icon]').forEach((x) => x.classList.toggle('on', x === b));
      root.querySelector('[data-preview-icon]').innerHTML = icon(draft.icon, { size: 34 });
    };
  });

  root.querySelectorAll('[data-color]').forEach((b) => {
    b.onclick = () => {
      draft.color = b.dataset.color;
      root.querySelectorAll('[data-color]').forEach((x) => x.classList.toggle('on', x === b));
      form.style.setProperty('--accent', draft.color);
    };
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = collect();
    if (!data.name) {
      f.name.focus();
      toast('Give it a name first');
      return;
    }
    if (isEdit) {
      updateHabit(habit.id, data);
      toast('Case updated');
      back(`/habit/${habit.id}`);
    } else {
      const created = addHabit({ ...data, category: cat.id });
      toast('Locked up. Clock is running.');
      go(`/habit/${created.id}`, { replace: true });
    }
  });
}

export function newHabitView(root) {
  const show = (categoryId) => {
    if (!categoryId) {
      pickerView(root, (id) => {
        show(id);
        window.scrollTo(0, 0);
      });
    } else {
      formView(root, { categoryId, onChangeCategory: () => show(null) });
    }
  };
  show(null);
}

export function editHabitView(root, id) {
  const habit = getHabit(id);
  if (!habit) {
    go('/', { replace: true });
    return;
  }
  formView(root, { habit });
}
