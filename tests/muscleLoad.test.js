import test from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISE_MUSCLES, MUSCLES } from '../src/features/body/data/muscles.js';
import { countRecentSets, countRoutineSets, getMuscleLoad } from '../src/features/body/muscleLoad.js';
import { workoutDays } from '../src/features/workout/data/workout.js';

const TODAY = 'Sat Jan 2 2027';
const set = (done, drops = []) => ({ kg: '20', reps: '', done, drops });
const session = (exercises) => ({ day: 'push', exercises });
const totals = (counts) => Object.fromEntries(getMuscleLoad(counts).map(m => [m.id, m.sets]));

test('todos los ejercicios de la rutina tienen músculos válidos y sin repetir', () => {
  const ids = workoutDays.flatMap(d => d.exercises).flatMap(e => [e.id, e.alternative?.id]).filter(Boolean);
  assert.deepEqual(ids.filter(id => !EXERCISE_MUSCLES[id]), []);
  assert.deepEqual(Object.keys(EXERCISE_MUSCLES).filter(id => !ids.includes(id)), []);
  for (const { primary, secondary } of Object.values(EXERCISE_MUSCLES)) {
    const all = [...primary, ...secondary];
    assert.ok(primary.length > 0 && all.every(m => MUSCLES[m]));
    assert.equal(new Set(all).size, all.length);
  }
});

test('1 punto al principal y 0,5 al secundario, de menos a más', () => {
  const load = getMuscleLoad({ 'press-plano-mancuernas': 3, butterfly: 1 });
  const byId = Object.fromEntries(load.map(m => [m.id, m]));
  assert.equal(load.length, 17);
  assert.equal(byId.pecho.sets, 4);
  assert.equal(byId['hombro-anterior'].sets, 2);
  assert.equal(byId.triceps.sets, 1.5);
  assert.equal(byId.gemelo.sets, 0);
  assert.equal(load.at(-1).id, 'pecho');
  assert.deepEqual(byId.triceps.exercises, [{ id: 'press-plano-mancuernas', sets: 1.5, isPrimary: false }]);
});

test('la rutina, una vez cada día, da los totales de la tabla aprobada', () => {
  assert.deepEqual(totals(countRoutineSets(workoutDays, { push: 1, pull: 1, pierna: 1 })), {
    'hombro-posterior': 1, oblicuos: 1, trapecio: 2, lumbar: 2, abdomen: 2, gluteo: 2, cuadriceps: 2, femoral: 2,
    gemelo: 2, 'hombro-lateral': 6, antebrazo: 6, 'espalda-media': 6, pecho: 9, 'hombro-anterior': 10, dorsal: 10, biceps: 11, triceps: 13,
  });
  const twice = totals(countRoutineSets(workoutDays, { push: 2, pull: 0, pierna: 0 }));
  assert.equal(twice.pecho, 18);
  assert.equal(twice.dorsal, 0);
});

test('un dropset completo es una serie y solo cuentan las hechas', () => {
  const log = { [`${TODAY}_push`]: session({ butterfly: [set(true, ['66', '46']), set(false, ['66']), { ...set(true), done: 'true' }] }) };
  assert.deepEqual(countRecentSets(log, TODAY), { butterfly: 1 });
});

test('últimos 7 días: hoy y los 6 anteriores, también al cambiar de año', () => {
  const one = session({ butterfly: [set(true)] });
  assert.deepEqual(countRecentSets({
    [`${TODAY}_push`]: one,
    'Sun Dec 27 2026_push': one,
    'Sat Dec 26 2026_push': one,
    'Sun Jan 3 2027_push': one,
  }, TODAY), { butterfly: 2 });
});

test('aguanta sesiones raras y ejercicios que no conoce', () => {
  const log = { [`${TODAY}_push`]: null, [`${TODAY}_pull`]: { day: 'pull' }, [`${TODAY}_x`]: session({ butterfly: 'x', 'remo-barra': [set(true)], toString: [set(true)] }), basura: 1 };
  const counts = countRecentSets(log, TODAY);
  assert.equal(getMuscleLoad(counts).at(-1).sets, 0);
});
