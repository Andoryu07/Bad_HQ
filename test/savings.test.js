import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { DAY, HOUR, WEEK, countText, elapsed, minutesText, money, savings } from '../src/stats.js';
import { totals } from '../src/views/home.js';

const NOW = Date.UTC(2026, 0, 31, 12);
const smoking = { start: NOW - 2 * WEEK, moneyPerWeek: 350, minutesPerWeek: 600, perWeek: 140 };

function close(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 1e-6, `expected ${expected}, got ${actual}`);
}

// Separators and the currency sign depend on the device language, so compare digits only.
const digits = (text) => text.replace(/\D/g, '');

describe('savings', () => {
  test('nothing is saved at the start', () => {
    assert.deepEqual(savings(smoking, 0), { money: 0, minutes: 0, avoided: 0 });
  });

  test('one week saves exactly the weekly amounts', () => {
    assert.deepEqual(savings(smoking, WEEK), { money: 350, minutes: 600, avoided: 140 });
  });

  test('parts of a week count too', () => {
    const day = savings(smoking, DAY);
    close(day.money, 50);
    close(day.minutes, 600 / 7);
    close(day.avoided, 20);
    close(savings(smoking, 12 * HOUR).money, 25);
  });

  test('a year is 365 days, not 52 weeks', () => {
    close(savings(smoking, 365 * DAY).money, 18250);
  });

  test('questions left at zero save nothing', () => {
    const habit = { moneyPerWeek: 0, minutesPerWeek: 90, perWeek: 0 };
    assert.deepEqual(savings(habit, 2 * WEEK), { money: 0, minutes: 180, avoided: 0 });
  });

  test('a start date in the future never gives negative savings', () => {
    const habit = { ...smoking, start: NOW + DAY };
    assert.equal(savings(habit, elapsed(habit, NOW)).money, 0);
  });
});

describe('totals on the home screen', () => {
  test('adds up habits with different start dates', () => {
    const sweets = { start: NOW - 7 * WEEK, moneyPerWeek: 100, minutesPerWeek: 30, perWeek: 5 };
    assert.deepEqual(totals([smoking, sweets], NOW), { moneySaved: 1400, minutes: 1410, avoided: 315 });
  });

  test('is zero without habits', () => {
    assert.deepEqual(totals([], NOW), { moneySaved: 0, minutes: 0, avoided: 0 });
  });
});

describe('money text', () => {
  test('small amounts show cents', () => {
    assert.match(money(19.287, 'USD'), /19[.,]29/);
    assert.match(money(0, 'USD'), /0[.,]00/);
  });

  test('amounts from 100 up are whole numbers', () => {
    assert.equal(digits(money(100, 'USD')), '100');
    assert.equal(digits(money(2203571.43, 'CZK')), '2203571');
  });

  test('an unknown currency still shows the amount', () => {
    assert.equal(money(12.5, '?'), '12.50 ?');
    assert.equal(money(1250, '?'), '1250 ?');
  });
});

describe('time and count text', () => {
  test('minutes turn into days, hours and minutes', () => {
    assert.equal(minutesText(0), '0m');
    assert.equal(minutesText(59.9), '59m');
    assert.equal(minutesText(60), '1h 0m');
    assert.equal(minutesText(1439), '23h 59m');
    assert.equal(minutesText(1440), '1d 0h');
    assert.equal(minutesText(4570), '3d 4h');
  });

  test('counts below ten show one decimal, larger ones round down', () => {
    assert.equal(countText(0), '0');
    assert.equal(countText(2.5), '2.5');
    assert.equal(countText(3), '3');
    assert.equal(countText(24.9), '24');
    assert.equal(digits(countText(24680.7)), '24680');
  });
});
