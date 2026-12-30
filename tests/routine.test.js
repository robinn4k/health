import test from 'node:test';
import assert from 'node:assert/strict';
import { EXERCISES } from '../src/features/body/exercises.js';
import { countRoutineSets, getMuscleLoad } from '../src/features/body/muscleLoad.js';
import {
  ORIGINAL, addExercise, applyPlan, hasPlan, findInRoutine, getAlternatives, isInDay, moveToDay, removeExercise, renameDay,
  resolveRoutine, setAlternative, moveToPlace, STARTER, swapPlaces, updateExercise,
} from '../src/features/routine/routine.js';
import { PLANS } from '../src/features/routine/plans.js';
import { workoutDays } from '../src/features/workout/data/workout.js';
import { formatWeights, getLastTime, planSets } from '../src/features/workout/workoutLog.js';
import { isRoutine } from '../src/shared/storage/routineFormat.js';

const clean = (value) => JSON.parse(JSON.stringify(value));
const day = (routine, id) => resolveRoutine(routine).find(d => d.id === id);
const ids = (routine, id) => day(routine, id).exercises.map(e => e.id);

test('la original, guardada y leída, es idéntica a la de siempre', () => {
  assert.equal(resolveRoutine(null), workoutDays);
  assert.ok(isRoutine(ORIGINAL));
  assert.deepEqual(clean(resolveRoutine(ORIGINAL)), clean(workoutDays));
});

test('cualquier ejercicio del catálogo se puede añadir y sirve en Entreno', () => {
  let routine = ORIGINAL;
  for (const { id } of EXERCISES) routine = addExercise(routine, 'pierna', id);
  assert.ok(isRoutine(clean(routine)));
  const all = day(routine, 'pierna').exercises;
  assert.equal(new Set(all.map(e => e.id)).size, all.length);
  for (const e of all) {
    assert.ok(e.name && e.target && (e.kind === 'timed' ? e.time : e.step > 0 && e.weights.length > 0), e.id);
    assert.equal(planSets(e, undefined, null).length, e.sets);
    assert.ok(formatWeights(e, e.weights), e.id);
  }
  const load = getMuscleLoad(countRoutineSets(resolveRoutine(routine), { push: 1, pull: 1, pierna: 1 }));
  assert.ok(load.every(m => m.sets > 0));
});

test('no repite un ejercicio en un día, tampoco como alternativa', () => {
  assert.deepEqual(addExercise(ORIGINAL, 'push', 'butterfly'), ORIGINAL);
  assert.deepEqual(addExercise(ORIGINAL, 'push', 'press-arnold-mancuernas'), ORIGINAL);
  assert.ok(ids(addExercise(ORIGINAL, 'pull', 'butterfly'), 'pull').includes('butterfly'));
});

test('quitar, ordenar y cambiar el nombre, sin tocar lo demás', () => {
  const removed = removeExercise(ORIGINAL, 'push', 'butterfly');
  assert.ok(!ids(removed, 'push').includes('butterfly'));
  assert.deepEqual(removed.days[1], ORIGINAL.days[1]);
  const moved = swapPlaces(ORIGINAL, 'push', 'press-plano-mancuernas', 'press-inclinado-mancuernas');
  assert.deepEqual(ids(moved, 'push').slice(0, 2), ['press-plano-mancuernas', 'press-inclinado-mancuernas']);
  assert.equal(day(renameDay(ORIGINAL, 'push', 'Empuje'), 'push').name, 'Empuje');
  assert.equal(day(renameDay(ORIGINAL, 'push', '  '), 'push').name, 'Push');
  assert.ok(isInDay(day(ORIGINAL, 'push'), 'butterfly')); // la original no se modifica
});

test('pasar a otro día se lleva series, pesos y alternativa', () => {
  const edited = updateExercise(ORIGINAL, 'push', 'press-hombro-mancuernas', { sets: 4, weights: ['30'] });
  const e = day(moveToDay(edited, 'push', 'pull', 'press-hombro-mancuernas'), 'pull').exercises.at(-1);
  assert.deepEqual([e.id, e.sets, e.weights, e.alternative.id], ['press-hombro-mancuernas', 4, ['30'], 'press-arnold-mancuernas']);
  const busy = addExercise(ORIGINAL, 'pull', 'press-arnold-mancuernas');
  assert.equal(day(moveToDay(busy, 'push', 'pull', 'press-hombro-mancuernas'), 'pull').exercises.at(-1).alternative, undefined);
  const same = addExercise(ORIGINAL, 'pull', 'butterfly');
  assert.equal(moveToDay(same, 'push', 'pull', 'butterfly'), same);
});

test('alternativa: del mismo músculo, que no esté ese día, y se puede quitar', () => {
  const push = day(ORIGINAL, 'push');
  const options = getAlternatives(push, push.exercises[0]).map(e => e.id);
  assert.ok(options.includes('press-pecho-maquina') && !options.includes('butterfly'));
  const set = setAlternative(ORIGINAL, 'push', 'press-inclinado-mancuernas', 'press-pecho-maquina');
  assert.equal(day(set, 'push').exercises[0].alternative.id, 'press-pecho-maquina');
  assert.equal(day(setAlternative(set, 'push', 'press-inclinado-mancuernas', null), 'push').exercises[0].alternative, undefined);
  assert.deepEqual(findInRoutine(resolveRoutine(set), 'press-pecho-maquina'), { days: ['Push'], isAlternative: true });
});

test('un ejercicio desconocido no se enseña, pero sigue guardado al hacer cambios', () => {
  const newer = structuredClone(ORIGINAL);
  newer.days[0].exercises.push({ id: 'del-futuro', sets: 2, weights: [''] });
  assert.ok(!ids(newer, 'push').includes('del-futuro'));
  assert.ok(removeExercise(newer, 'push', 'butterfly').days[0].exercises.some(e => e.id === 'del-futuro'));
});

test('el subtítulo sigue a los ejercicios y un día puede quedar vacío', () => {
  let routine = ORIGINAL;
  for (const id of ids(ORIGINAL, 'push')) routine = removeExercise(routine, 'push', id);
  assert.equal(day(routine, 'push').subtitle, 'Sin ejercicios');
  assert.equal(day(addExercise(addExercise(routine, 'push', 'curl-polea'), 'push', 'crunch-polea'), 'push').subtitle, 'Brazo y abdomen');
});

test('fecha del último entreno de un ejercicio, con y sin hoy', () => {
  const s = { exercises: { butterfly: [{ kg: '80', reps: '', done: true, drops: [] }] } };
  const log = { 'Tue Dec 22 2026_push': s, 'Wed Dec 23 2026_push': s };
  assert.equal(getLastTime(log, 'butterfly'), Date.UTC(2026, 11, 23));
  assert.equal(getLastTime(log, 'butterfly', 'Wed Dec 23 2026'), Date.UTC(2026, 11, 22));
  assert.equal(getLastTime(log, 'dominadas'), 0);
});

test('mueve un ejercicio a cualquier puesto sin perder ninguno', () => {
  const ids = (r) => r.days[0].exercises.map((e) => e.id);
  const [a, b, c, ...rest] = ids(ORIGINAL);
  assert.deepEqual(ids(moveToPlace(ORIGINAL, 'push', a, 2)), [b, c, a, ...rest]);
  assert.deepEqual(ids(moveToPlace(ORIGINAL, 'push', c, 0)), [c, a, b, ...rest]);
  assert.deepEqual(ids(moveToPlace(ORIGINAL, 'push', a, rest.length + 2)), [b, c, ...rest, a]);
  assert.deepEqual(ids(moveToPlace(ORIGINAL, 'push', 'no-existe', 0)), ids(ORIGINAL));
});

test('la rutina de inicio no trae pesos de nadie, tampoco al añadir', () => {
  const hasWeight = (r) => /"weights":\[[^\]]*[1-9]/.test(JSON.stringify(r));
  assert.ok(isRoutine(STARTER) && hasWeight(ORIGINAL) && !hasWeight(STARTER));
  const id = STARTER.days[0].exercises[0].id;
  assert.ok(!hasWeight(addExercise(STARTER, 'pierna', id)));
  assert.ok(!hasWeight(setAlternative(STARTER, 'pull', STARTER.days[1].exercises[0].id, id)));
  assert.deepEqual(STARTER.days.map(d => d.exercises.map(e => e.id)), ORIGINAL.days.map(d => d.exercises.map(e => e.id)));
});

test('poner un plan cambia solo ese día y conserva los pesos', () => {
  for (const [dayId, plan] of Object.entries(PLANS)) {
    for (const start of [ORIGINAL, STARTER]) {
      const mine = updateExercise(updateExercise(start, dayId, 'sentadilla-goblet', { weights: ['24', '14'] }), dayId, 'prensa-piernas', { weights: ['120'] });
      const next = clean(applyPlan(mine, dayId, plan));
      assert.ok(isRoutine(next));
      assert.deepEqual(ids(next, dayId), plan.items.map(e => e.id));
      const [press] = day(next, dayId).exercises;
      assert.deepEqual([press.weights, press.alternative.id, press.alternative.weights], [['120'], 'sentadilla-goblet', ['24', '14']]);
      assert.ok(day(next, dayId).exercises.every(e => e.sets === 2 && (!e.alternative || e.alternative.sets === 2)));
      assert.deepEqual(next.days.filter(d => d.id !== dayId), clean(mine.days.filter(d => d.id !== dayId)));
      assert.ok(hasPlan(day(next, dayId), plan) && !hasPlan(day(mine, dayId), plan));
      assert.deepEqual(clean(applyPlan(next, dayId, plan)), next);
      const empty = { ...mine, days: mine.days.map(d => (d.id === dayId ? { ...d, exercises: [] } : d)) };
      assert.deepEqual(ids(applyPlan(empty, dayId, plan), dayId), plan.items.map(e => e.id));
    }
  }
});
