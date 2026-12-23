import test from 'node:test';
import assert from 'node:assert/strict';
import { CATALOG, EQUIPMENT, GROUPS, LEVEL_NAMES, STUDIES } from '../src/features/body/data/catalog.js';
import { EXERCISE_MUSCLES, MUSCLES } from '../src/features/body/data/muscles.js';

const muscles = (e) => EXERCISE_MUSCLES[e.id] ?? e;

test('cada ejercicio aparece una vez, con su propia imagen', () => {
  assert.equal(new Set(CATALOG.map((e) => e.id)).size, CATALOG.length);
  const sources = CATALOG.filter((e) => e.source).map((e) => e.source);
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
