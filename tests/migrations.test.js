import test from 'node:test';
import assert from 'node:assert/strict';
import {
  BACKUP_KEYS, KEYS, LEGACY_EXERCISE_IDS,
  loadNotes, loadWorkoutLog, migrateNotes, migrateWorkoutLog,
} from '../src/shared/storage/migrations.js';
import { workoutDays } from '../src/features/workout/data/workout.js';

function fakeStorage(initial = {}, { failOn } = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: k => (Object.hasOwn(data, k) ? data[k] : null),
    setItem: (k, v) => {
      if (k === failOn) throw new Error('QuotaExceededError');
      data[k] = String(v);
    },
  };
}

const set = (kg, done = true) => [{ kg, reps: '10', done }, { kg: '', reps: '', done: false }];
const oldLog = () => ({
  'Wed Dec 16 2026_push': { day: 'push', exercises: { 1: set('60'), 12: set('5') } },
  'Tue Dec 22 2026_pull': { day: 'pull', exercises: { 1: set('10'), 11: set('8') } },
});

test('la tabla congelada coincide con los ids de la rutina actual', () => {
  const known = new Set(Object.values(LEGACY_EXERCISE_IDS).flatMap(Object.values));
  for (const day of workoutDays) {
    for (const exercise of day.exercises) assert.ok(known.has(exercise.id), exercise.id);
  }
});

test('los ids son únicos entre push y pull', () => {
  const ids = Object.values(LEGACY_EXERCISE_IDS).flatMap(Object.values);
  assert.equal(ids.length, 23);
  assert.equal(new Set(ids).size, 23);
});

test('traduce cada número según su día y conserva las series', () => {
  assert.deepEqual(migrateWorkoutLog(oldLog()), {
    'Wed Dec 16 2026_push': { day: 'push', exercises: { 'press-banca-plano': set('60'), abdominales: set('5') } },
    'Tue Dec 22 2026_pull': { day: 'pull', exercises: { dominadas: set('10'), 'superset-muneca': set('8') } },
  });
});

test('no descarta nada que no sepa traducir', () => {
  const log = {
    'Mon Apr 13 2026': { day: 'push', exercises: { 1: set('40') } },
    'Wed Dec 16 2026_push': { day: 'push', exercises: { 99: set('1') } },
    'Thu Dec 17 2026_push': { day: 'push', exercises: { 1: set('a'), 'press-banca-plano': set('b') } },
    'Fri Dec 18 2026_push': null,
  };
  assert.deepEqual(migrateWorkoutLog(log), log);
});

test('guarda copia exacta antes de migrar, y la segunda vez no cambia nada', () => {
  const raw = JSON.stringify(oldLog());
  const storage = fakeStorage({ [KEYS.workoutLog]: raw });
  const first = loadWorkoutLog(storage);
  assert.equal(storage.data[BACKUP_KEYS.workoutLog], raw);
  const snapshot = { ...storage.data };
  assert.deepEqual(loadWorkoutLog(storage), first);
  assert.deepEqual(storage.data, snapshot);
});

test('si la copia falla, lo guardado no se toca', () => {
  const raw = JSON.stringify(oldLog());
  const storage = fakeStorage({ [KEYS.workoutLog]: raw }, { failOn: BACKUP_KEYS.workoutLog });
  assert.ok(loadWorkoutLog(storage)['Wed Dec 16 2026_push'].exercises['press-banca-plano']);
  assert.equal(storage.data[KEYS.workoutLog], raw);
});

test('datos ilegibles: se apartan en vez de perderse', () => {
  const storage = fakeStorage({ [KEYS.workoutLog]: '{roto' });
  assert.deepEqual(loadWorkoutLog(storage), {});
  assert.equal(storage.data[`${KEYS.workoutLog}_corrupt`], '{roto');
});

test('sin datos no crea nada', () => {
  const storage = fakeStorage();
  assert.deepEqual(loadWorkoutLog(storage), {});
  assert.deepEqual(loadNotes(storage), {});
  assert.deepEqual(storage.data, {});
});

test('notas: migra las de ejercicios y respeta las de comidas', () => {
  const notes = { ex_push_4: 'asiento 3', ex_pull_4: 'agarre V', meal_cena: 'sin pan', ex_push_99: '?' };
  const raw = JSON.stringify(notes);
  const storage = fakeStorage({ [KEYS.notes]: raw });
  const migrated = loadNotes(storage);
  assert.deepEqual(migrated, {
    ex_butterfly: 'asiento 3', 'ex_remo-polea-baja': 'agarre V', meal_cena: 'sin pan', ex_push_99: '?',
  });
  assert.equal(storage.data[BACKUP_KEYS.notes], raw);
  assert.equal(migrateNotes(migrated), migrated);
});
