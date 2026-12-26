import assert from 'node:assert/strict';
import test from 'node:test';
import { formatRest } from '../src/features/workout/restClock.js';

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
