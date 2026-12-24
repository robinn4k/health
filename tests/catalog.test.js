import { ALIASES } from '../src/features/body/data/aliases.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { CATALOG, EQUIPMENT, GROUPS, LEVEL_NAMES, STUDIES } from '../src/features/body/data/catalog.js';
import { EXERCISE_MUSCLES, MUSCLES } from '../src/features/body/data/muscles.js';
import { STEPS } from '../src/features/body/data/steps.js';
import { EXERCISES, findExercises } from '../src/features/body/exercises.js';
import { workoutDays } from '../src/features/workout/data/workout.js';

const muscles = (e) => EXERCISE_MUSCLES[e.id] ?? e;

test('cada ejercicio aparece una vez, con su propia imagen', () => {
  assert.equal(new Set(CATALOG.map((e) => e.id)).size, CATALOG.length);
  // Estos dos comparten imagen con otro que hace el mismo gesto.
  const shared = ['elevacion-escapular', 'colgado-pasivo'];
  const sources = CATALOG.filter((e) => !shared.includes(e.id)).map((e) => e.source);
  assert.ok(sources.every((s) => /^\d{4}$/.test(s)));
  assert.equal(new Set(sources).size, sources.length);
});

test('el catálogo incluye toda la rutina', () => {
  const ids = new Set(CATALOG.map((e) => e.id));
  assert.deepEqual(Object.keys(EXERCISE_MUSCLES).filter((id) => !ids.has(id)), []);
});

test('material, nivel, motivo, estudio y músculos son válidos', () => {
  for (const e of CATALOG) {
    assert.ok(EQUIPMENT[e.equipment] && LEVEL_NAMES[e.level] && e.why, e.id);
    assert.ok(!e.study || STUDIES[e.study], e.id);
    // Los de la rutina no repiten aquí el nombre ni los músculos.
    assert.equal(Boolean(e.name && e.primary), !EXERCISE_MUSCLES[e.id], e.id);
    const { primary, secondary } = muscles(e);
    assert.ok(primary.length > 0, e.id);
    for (const m of [...primary, ...secondary]) assert.ok(MUSCLES[m], `${e.id}: ${m}`);
    assert.ok(!primary.some((m) => secondary.includes(m)), e.id);
  }
});

test('cada músculo está en un grupo y tiene ejercicios donde es el principal', () => {
  const grouped = Object.values(GROUPS).flatMap((g) => g.muscles);
  assert.deepEqual([...grouped].sort(), Object.keys(MUSCLES).sort());
  for (const m of grouped) assert.ok(CATALOG.some((e) => muscles(e).primary.includes(m)), m);
});

test('cada ejercicio tiene sus tres pasos y, si lleva imagen, los dos archivos', () => {
  assert.deepEqual(Object.keys(STEPS).sort(), CATALOG.filter((e) => !e.steps).map((e) => e.id).sort());
  assert.equal(new Set(EXERCISES.map((e) => e.name.toLowerCase())).size, EXERCISES.length);
  for (const e of EXERCISES) {
    assert.equal(e.steps.length, 3, e.id);
    assert.ok(e.steps.every((s) => /^[A-ZÁÉÍÓÚ].*\.$/.test(s)), e.id);
    assert.ok(!/repetici/i.test(e.steps.join()), e.id);
    assert.ok(!/peso muerto/i.test(e.name), e.id);
    for (const type of ['gif', 'jpg']) {
      assert.equal(existsSync(new URL(`../public/ejercicios/${e.id}.${type}`, import.meta.url)), e.media, `${e.id}.${type}`);
    }
  }
});

test('media coincide con el de la rutina', () => {
  const routine = workoutDays.flatMap((d) => d.exercises).flatMap((e) => (e.alternative ? [e, e.alternative] : [e]));
  for (const { id, media = false } of routine) assert.equal(EXERCISES.find((e) => e.id === id).media, media, id);
});

const idsOf = (sections) => sections.flatMap((s) => s.exercises.map((e) => e.id));

test('sin filtros salen todos, una vez', () => {
  const ids = idsOf(findExercises({}));
  assert.equal(ids.length, CATALOG.length);
  assert.equal(new Set(ids).size, ids.length);
});

test('un músculo: primero los principales, de más a menos recomendado', () => {
  const [main, extra] = findExercises({ area: 'triceps' });
  assert.equal(main.title, 'Tríceps');
  assert.ok(main.exercises.some((e) => e.id === 'fondos-paralelas')); // también tiene el pecho de principal
  assert.deepEqual(main.exercises.map((e) => e.level), main.exercises.map((e) => e.level).toSorted((a, b) => b - a));
  assert.equal(extra.title, 'También lo trabajan');
  assert.ok(extra.exercises.every((e) => e.secondary.includes('triceps')));
});

test('un grupo no repite ejercicios ni mezcla otros músculos', () => {
  const sections = findExercises({ area: 'grupo:pierna' });
  assert.deepEqual(sections.map((s) => s.title), ['Cuádriceps', 'Femoral', 'Glúteo', 'Gemelo']);
  const ids = idsOf(sections);
  assert.equal(new Set(ids).size, ids.length);
});

test('busca sin tildes ni mayúsculas y junta los filtros', () => {
  assert.ok(idsOf(findExercises({ query: 'JALON' })).length >= 5);
  const bulgarian = idsOf(findExercises({ query: 'BULGARA' }));
  assert.equal(bulgarian[0], 'sentadilla-bulgara');
  assert.deepEqual(bulgarian, idsOf(findExercises({ query: 'búlgara' })));
  const found = findExercises({ area: 'pecho', equipment: 'polea' })[0].exercises;
  assert.ok(found.length > 0 && found.every((e) => e.equipment === 'polea' && e.primary.includes('pecho')));
  assert.deepEqual(findExercises({ query: 'zzz' }), []);
});

test('el buscador encuentra por otros nombres, también en inglés', () => {
  const find = (query) => findExercises({ query }).flatMap((s) => s.exercises.map((e) => e.id));
  assert.ok(find('pull ups').includes('dominadas'));
  assert.ok(find('Rompecráneos').length > 0);
  assert.ok(find('smith squat').length > 0);
  const ids = new Set(CATALOG.map((e) => e.id));
  assert.ok(Object.keys(ALIASES).every((id) => ids.has(id)));
  assert.deepEqual([find('peso muerto'), find('deadlift')], [[], []]);
});
