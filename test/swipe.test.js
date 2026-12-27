import { test } from 'node:test';
import assert from 'node:assert/strict';
import { swipeStep } from '../src/swipe.js';

test('a quick sideways move changes the section', () => {
  assert.equal(swipeStep(-120, 10, 200), 1);
  assert.equal(swipeStep(120, -10, 200), -1);
});

test('taps, short moves and slow drags do nothing', () => {
  assert.equal(swipeStep(0, 0, 50), 0);
  assert.equal(swipeStep(-40, 0, 100), 0);
  assert.equal(swipeStep(-200, 0, 1200), 0);
});

test('scrolling, even at a slant, does nothing', () => {
  assert.equal(swipeStep(5, -400, 200), 0);
  assert.equal(swipeStep(-100, -200, 200), 0);
  assert.equal(swipeStep(-100, 80, 200), 0);
});
