import assert from 'node:assert/strict';
import test from 'node:test';
import { formatRest, readRest, resumeRest, skipRest } from '../src/features/workout/restClock.js';

test('el descanso se escribe con minutos, segundos y centésimas', () => {
  assert.equal(formatRest(43270), '00:43,27');
  assert.equal(formatRest(90000), '01:30,00');
  assert.equal(formatRest(59999), '01:00,00');
  assert.equal(formatRest(600000), '10:00,00');
  assert.equal(formatRest(1), '00:00,01');
});

test('al acabar se queda en cero, nunca en negativo', () => {
  assert.equal(formatRest(0), '00:00,00');
  assert.equal(formatRest(-300), '00:00,00');
});

test('un descanso saltado sigue por donde iba', () => {
  const skipped = skipRest({ endsAt: 143000, total: 90000 }, 100000);
  assert.deepEqual(skipped, { left: 43000, total: 90000, skippedAt: 100000 });
  assert.deepEqual(resumeRest(skipped, 160000), { endsAt: 203000, total: 90000 });
  assert.equal(skipRest({ endsAt: 100000, total: 90000 }, 100000), null);
});

test('un descanso guardado solo vale si sigue en marcha o se ha saltado hace poco', () => {
  const running = { endsAt: 5000, total: 90000 };
  assert.equal(readRest(running, 4000), running);
  assert.equal(readRest(running, 5000), null);
  const skipped = { left: 43000, total: 90000, skippedAt: 0 };
  assert.equal(readRest(skipped, 14 * 60000), skipped);
  assert.equal(readRest(skipped, 15 * 60000), null);
  for (const bad of [null, undefined, {}, { endsAt: 9e12 }, { left: 5, total: 9 }]) assert.equal(readRest(bad, 1), null);
});
