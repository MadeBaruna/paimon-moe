import assert from 'node:assert/strict';
import test from 'node:test';
import { accountKeys, resetKeys } from '../src/stores/accountKeys.js';

test('reset, deletion and main account swaps include all five wish histories', () => {
  for (const banner of ['character-event', 'weapon-event', 'standard', 'chronicled', 'beginners']) {
    const key = 'wish-counter-' + banner;
    assert.ok(resetKeys.includes(key), key);
    assert.ok(accountKeys.includes(key), key);
  }
});

test('reset keeps server and level settings with the account', () => {
  for (const key of ['server', 'ar', 'wl']) {
    assert.ok(accountKeys.includes(key));
    assert.ok(!resetKeys.includes(key));
  }
});
