import { getState, updateSettings, importData, wipeAll } from '../store.js';
import { icon } from '../icons.js';
import { esc, modal, confirm, toast } from '../ui.js';
import { saveBackupFile, copyBackupCode, readFile } from '../backup.js';

const CURRENCIES = [
  'USD', 'EUR', 'GBP', 'CZK', 'PLN', 'HUF', 'CHF', 'SEK', 'NOK', 'DKK',
  'CAD', 'AUD', 'NZD', 'JPY', 'CNY', 'INR', 'BRL', 'MXN', 'TRY', 'UAH', 'ZAR',
];

function currencyLabel(code) {
  try {
    const name = new Intl.DisplayNames(undefined, { type: 'currency' }).of(code);
    return `${code} · ${name}`;
  } catch {
    return code;
  }
}

async function restore(text) {
  const ok = await confirm('Restore backup?', 'Everything currently on this device will be replaced by the backup.', {
    yes: 'Restore',
    danger: true,
  });
  if (!ok) return;
  try {
    const n = importData(text);
    toast(`Restored ${n} case${n === 1 ? '' : 's'}`);
  } catch (err) {
    toast(err.message.includes('Bad HQ') ? err.message : 'That backup could not be read');
  }
}

export function settingsView(root) {
  const { settings, habits } = getState();
  const currencies = CURRENCIES.includes(settings.currency) ? CURRENCIES : [settings.currency, ...CURRENCIES];

  root.innerHTML = `
    <header class="page-head">
      <span class="label">Back office</span>
      <h1>Setup</h1>
    </header>

    <section class="panel box">
      <h2>${icon('money', { size: 22 })} Currency</h2>
      <p>Used for every money total in the app.</p>
      <select class="input" data-currency>
        ${currencies.map((c) => `<option value="${c}" ${c === settings.currency ? 'selected' : ''}>${esc(currencyLabel(c))}</option>`).join('')}
      </select>
    </section>

    <section class="panel box">
      <h2>${icon('moon', { size: 22 })} Lights</h2>
      <p>Day shift, night shift, or follow your device.</p>
      <div class="seg" data-theme-seg>
        ${[
          ['auto', 'Auto'],
          ['light', 'Day'],
          ['dark', 'Night'],
        ]
          .map(([v, l]) => `<button type="button" data-v="${v}" class="${settings.theme === v ? 'on' : ''}">${l}</button>`)
          .join('')}
      </div>
    </section>

    <section class="panel box">
      <h2>${icon('lock', { size: 22 })} Evidence locker</h2>
      <p>Your ${habits.length} case${habits.length === 1 ? '' : 's'} live only on this device. Nothing is uploaded. Make a backup before switching devices.</p>
      <div class="panel-actions">
        <button class="btn" data-save>${icon('download', { size: 20 })} Save backup file</button>
        <button class="btn" data-copy>${icon('copy', { size: 20 })} Copy backup code</button>
        <label class="btn">${icon('upload', { size: 20 })} Restore from file
          <input type="file" accept="application/json,.json,text/plain" class="visually-hidden" data-file />
        </label>
        <button class="btn" data-paste>${icon('edit', { size: 20 })} Paste backup code</button>
      </div>
    </section>

    <section class="panel box danger-zone">
      <h2>${icon('skull', { size: 22 })} Burn the files</h2>
      <p>Delete every case and setting from this device.</p>
      <button class="btn danger wide" data-wipe>${icon('trash', { size: 20 })} Wipe everything</button>
    </section>

    <footer class="about">
      <div class="about-logo"><span>Bad</span><span>HQ</span></div>
      <p class="label">Version ${__APP_VERSION__} · Works offline · No account · No tracking</p>
    </footer>`;

  root.querySelector('[data-currency]').onchange = (e) => {
    updateSettings({ currency: e.target.value });
    toast(`Currency set to ${e.target.value}`);
  };

  root.querySelectorAll('[data-theme-seg] button').forEach((b) => {
    b.onclick = () => updateSettings({ theme: b.dataset.v });
  });

  root.querySelector('[data-save]').onclick = async () => {
    try {
      toast(await saveBackupFile());
    } catch {
      toast('Could not save the file. Try "Copy backup code".');
    }
  };

  root.querySelector('[data-copy]').onclick = async () => toast(await copyBackupCode());

  root.querySelector('[data-file]').onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) restore(await readFile(file));
  };

  root.querySelector('[data-paste]').onclick = async () => {
    const res = await modal({
      title: 'Paste backup',
      text: 'Paste the backup code you copied earlier.',
      body: '<textarea class="input mono backup-paste" name="code" placeholder="{ ... }"></textarea>',
      actions: [
        { label: 'Cancel', value: false, cls: 'ghost' },
        { label: 'Restore', value: true, cls: 'primary' },
      ],
    });
    if (!res || !res.value) return;
    const code = res.sheet.querySelector('[name=code]').value.trim();
    if (code) restore(code);
  };

  root.querySelector('[data-wipe]').onclick = async () => {
    const ok = await confirm('Wipe everything?', 'All cases, history and settings will be deleted from this device. This cannot be undone.', {
      yes: 'Wipe',
      danger: true,
    });
    if (ok) {
      wipeAll();
      toast('All files burned');
    }
  };
}
