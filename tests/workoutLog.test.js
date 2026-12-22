import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { workoutDays } from '../src/features/workout/data/workout.js';
import {
  formatWeights, getLastSets, getLastWeights, isFinished, parseLogKey, parseWeight, planSets,
  sortedLogKeys, stepWeight, suggestDay, toStoredSets,
} from '../src/features/workout/workoutLog.js';

const TODAY = 'Thu Dec 24 2026';
const entry = (kg, id = 'butterfly') => ({ day: 'push', exercises: { [id]: [{ kg, reps: '10', done: true }] } });
const set = (kg, drops = [], done = true) => ({ kg, reps: '', done, drops });
const exercise = { id: 'butterfly', sets: 2, weights: ['86', '66', '46'] };
const lastKg = (log, id) => getLastWeights(getLastSets(log, id, TODAY))?.[0] ?? null;

test('ordena por fecha real, no por texto', () => {
  const log = {
    'Wed Dec 16 2026_push': entry('16'),
    'Fri Dec 18 2026_push': entry('18'),
    'Tue Dec 22 2026_push': entry('22'),
    'Fri Jan 1 2027_push': entry('1'),
    'Thu Dec 31 2026_push': entry('31'),
  };
  assert.deepEqual(sortedLogKeys(log).map(k => k.slice(0, 15).trim()), [
    'Fri Jan 1 2027_', 'Thu Dec 31 2026', 'Tue Dec 22 2026', 'Fri Dec 18 2026', 'Wed Dec 16 2026',
  ]);
  assert.equal(lastKg(log, 'butterfly'), '1');
});

test('interpreta exactamente lo que produce toDateString, todos los días de 2 años', () => {
  let previous = -Infinity;
  for (let i = 0; i < 731; i++) {
    const { time, day } = parseLogKey(new Date(2026, 0, 1 + i).toDateString() + '_pull');
    assert.ok(time > previous);
    assert.equal(day, 'pull');
    previous = time;
  }
});

test('la última vez salta hoy, las sesiones vacías y las entradas raras', () => {
  const log = {
    [`${TODAY}_push`]: entry('99'),
    'Tue Dec 22 2026_push': { day: 'push', exercises: { butterfly: [set('', [], false)] } },
    'Mon Dec 21 2026_push': { day: 'push' },
    'Sun Dec 20 2026_push': null,
    'Sat Dec 19 2026': entry('999'),
    'Wed Dec 16 2026_push': entry('50'),
  };
  assert.equal(lastKg(log, 'butterfly'), '50');
  assert.equal(lastKg(log, 'no-existe'), null);
  assert.equal(lastKg({}, 'butterfly'), null);
});

test('las series proponen: lo hecho hoy, la última vez o la rutina, en ese orden', () => {
  const weights = (today, last) => planSets(exercise, today, last).map(s => s.weights.join('/'));
  assert.deepEqual(weights(undefined, null), ['86/66/46', '86/66/46']);
  assert.deepEqual(weights(undefined, [set('90', ['70']), set('88', ['60'])]), ['90/70', '88/60']);
  assert.deepEqual(weights([set('92', ['72']), set('', [], false)], [set('90', ['70'])]), ['92/72', '92/72']);
});

test('una serie antigua, sin bajadas apuntadas, no quita las de la rutina', () => {
  const old = [{ kg: '80', reps: '8', done: true }];
  assert.deepEqual(planSets(exercise, undefined, old)[0].weights, ['86', '66', '46']);
  assert.deepEqual(getLastWeights(old), ['80']);
});

test('guardar no inventa pesos en series sin tocar y conserva las repeticiones antiguas', () => {
  const today = [{ kg: '80', reps: '8', done: true }, { kg: '', reps: '', done: false }];
  const stored = toStoredSets(planSets(exercise, today, null));
  assert.deepEqual(stored, [{ kg: '80', reps: '8', done: true, drops: [] }, { kg: '', reps: '', done: false, drops: [] }]);
  assert.equal(isFinished(stored), false);
  assert.equal(isFinished([]), false);
  assert.equal(isFinished([set('1')]), true);
});

test('los ejercicios de tiempo se guardan sin peso', () => {
  const hang = { id: 'colgado-pasivo', sets: 2, weights: [], kind: 'timed', time: '30-45 s' };
  const sets = planSets(hang).map(s => ({ ...s, done: true }));
  assert.deepEqual(toStoredSets(sets)[0], set(''));
  assert.deepEqual(planSets(hang, toStoredSets(sets))[0].weights, []);
});

test('propone el contrario del último Push o Pull hecho', () => {
  const done = (day) => ({ day, exercises: { x: [set('1')] } });
  assert.equal(suggestDay({}, TODAY), 'push');
  assert.equal(suggestDay({ 'Tue Dec 22 2026_push': done('push') }, TODAY), 'pull');
  assert.equal(suggestDay({ 'Tue Dec 22 2026_push': done('push'), 'Wed Dec 23 2026_pierna': done('pierna') }, TODAY), 'pull');
  assert.equal(suggestDay({ [`${TODAY}_push`]: done('push') }, TODAY), 'push');
});

test('lee, cambia y escribe pesos con coma decimal', () => {
  assert.equal(parseWeight('6,8'), '6.8');
  assert.equal(parseWeight(' 24 '), '24');
  for (const bad of ['', 'abc', '-3', '1e3', '6,', '1234']) assert.equal(parseWeight(bad), null);
  assert.equal(stepWeight('6.8', 1), '7.8');
  assert.equal(stepWeight('1', -2), '0');
  assert.equal(stepWeight('', 2), '2');
  assert.equal(formatWeights(exercise, ['6.8', '4.5']), '6,8 → 4,5 kg');
  assert.equal(formatWeights({ kind: 'added' }, ['15', '0']), '+15 kg → sin lastre');
  assert.equal(formatWeights({ kind: 'added' }, ['0']), 'Peso corporal');
});

test('la rutina tiene ids únicos, no numéricos, e imagen cuando dice que la hay', () => {
  const all = workoutDays.flatMap(d => d.exercises).flatMap(e => [e, e.alternative].filter(Boolean));
  assert.equal(new Set(all.map(e => e.id)).size, all.length);
  for (const e of all) {
    assert.match(e.id, /^[a-z][a-z-]+$/);
    if (e.media) for (const type of ['gif', 'jpg']) assert.ok(existsSync(new URL(`../public/ejercicios/${e.id}.${type}`, import.meta.url)), e.id);
  }
});
