import test from 'node:test';
import assert from 'node:assert/strict';
import { getLastWeight, parseLogKey, sortedLogKeys } from '../src/features/workout/workoutLog.js';

const entry = (kg, id = 'butterfly') => ({ day: 'push', exercises: { [id]: [{ kg, reps: '10', done: true }] } });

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
  assert.equal(getLastWeight(log, 'butterfly'), '1');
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

test('salta sesiones sin peso y entradas raras', () => {
  const log = {
    'Tue Dec 22 2026_push': entry(''),
    'Mon Dec 21 2026_push': { day: 'push' },
    'Sun Dec 20 2026_push': null,
    'Sat Dec 19 2026': entry('999'),
    'Wed Dec 16 2026_push': entry('50'),
  };
  assert.equal(getLastWeight(log, 'butterfly'), '50');
  assert.equal(getLastWeight(log, 'no-existe'), null);
  assert.equal(getLastWeight({}, 'butterfly'), null);
});
