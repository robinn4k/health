import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { MUSCLES } from '../src/features/body/data/muscles.js';
import { RELIEF } from '../src/features/body/data/relief.js';
import { STRETCH_LIST, STRETCHES } from '../src/features/body/data/stretches.js';

const ids = STRETCH_LIST.map((s) => s.id);

test('cada estiramiento sale una vez, con músculos, pasos e imagen', () => {
  assert.equal(new Set(ids).size, ids.length);
  for (const { id, name, material, muscles, first = [], steps } of STRETCH_LIST) {
    assert.ok(name && material && steps.length >= 2 && muscles.length, id);
    assert.ok(muscles.every((m) => MUSCLES[m]) && first.every((m) => muscles.includes(m)), id);
    for (const type of ['gif', 'jpg']) assert.ok(existsSync(new URL(`../public/ejercicios/${id}.${type}`, import.meta.url)), id);
  }
});

test('lumbar, abdomen y bíceps siguen sin estiramiento', () => {
  const covered = new Set(STRETCH_LIST.flatMap((s) => s.muscles));
  assert.deepEqual(Object.keys(MUSCLES).filter((m) => !covered.has(m)), ['biceps', 'lumbar', 'abdomen']);
  assert.deepEqual(Object.keys(MUSCLES).filter((m) => !STRETCHES[m]), ['biceps', 'lumbar', 'abdomen']);
});

test('cada zona de «Aliviar» dice qué hacer, cuándo pedir ayuda y de dónde sale', () => {
  for (const { id, steps, stretches, seekHelp, sources } of RELIEF) {
    assert.ok(steps.every((s) => s.title && s.text) && seekHelp.length && sources.every((s) => s.url.startsWith('https://')), id);
    assert.ok(stretches.every((s) => ids.includes(s)), id);
  }
  assert.deepEqual(RELIEF.find((z) => z.id === 'lumbar').stretches, []);
});
