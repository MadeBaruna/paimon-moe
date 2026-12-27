import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

test('the Third Descender achievement uses its in-game English title', () => {
  const groups = JSON.parse(readFileSync(new URL('../src/data/achievement/en.json', import.meta.url), 'utf8'));
  const achievement = groups[0].achievements.flat().find(({ id }) => id === 84416);
  assert.equal(achievement.name, 'The Path He Walked');
});
