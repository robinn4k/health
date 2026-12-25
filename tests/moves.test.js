import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getExercise } from '../src/features/body/exercises.js';
import { MUSCLES } from '../src/features/body/data/muscles.js';
import { STRETCH_LIST } from '../src/features/body/data/stretches.js';
import { applyPose, BONES, createRig, JOINTS } from '../src/features/body/model/rig.js';
import { getPose, getProgress, STILL } from '../src/features/body/model/poses.js';
import { EXERCISE_MOVES } from '../src/features/body/model/exerciseMoves.js';
import { workoutDays } from '../src/features/workout/data/workout.js';
import { STRETCH_MOVES } from '../src/features/body/model/stretchMoves.js';

const ALL_MOVES = { ...STRETCH_MOVES, ...EXERCISE_MOVES };
const steps = Array.from({ length: 11 }, (_, i) => i / 10);
const near = (a, b, max) => Math.hypot(a.x - b[0], a.y - b[1], a.z - b[2]) < max;

test('cada estiramiento del catálogo tiene su animación', () => {
  assert.deepEqual(Object.keys(STRETCH_MOVES).sort(), STRETCH_LIST.map(({ id }) => id).sort());
  for (const [id, { side, view, focus, seconds }] of Object.entries(STRETCH_MOVES)) {
    assert.ok(STRETCH_LIST.find((s) => s.id === id).muscles.every((m) => 'LR'.includes(side[m] ?? side)) && Number.isFinite(view) && focus.length === 2 && seconds >= 5, id);
  }
});

test('toda la rutina original, con sus alternativas, tiene animación', () => {
  const ids = workoutDays.flatMap((day) => day.exercises.flatMap((e) => (e.alternative ? [e.id, e.alternative.id] : [e.id])));
  assert.deepEqual(ids.filter((id) => !(id in EXERCISE_MOVES)), []);
});

test('cada ejercicio animado está en el catálogo y se mueve', () => {
  for (const [id, { isLift, isHold, view, focus, seconds, from, to }] of Object.entries(EXERCISE_MOVES)) {
    assert.ok(getExercise(id), id);
    assert.ok(Boolean(isLift) !== Boolean(isHold) && Number.isFinite(view) && focus.length === 2 && seconds >= 3, id);
    assert.notDeepEqual(getPose({ from, to }, 1), getPose({ from, to }, 0), id);
  }
});

// En los dos extremos, lo que se agarra no cambia de tamaño: la barra es rígida.
test('las manos que cogen una barra no se separan', () => {
  const rig = createRig();
  for (const [id, move] of Object.entries(EXERCISE_MOVES).filter(([, m]) => m.props?.some((p) => p.ends?.map(([bone]) => bone).join() === 'handL,handR'))) {
    const widths = steps.map((t) => {
      const { place } = applyPose(rig, getPose(move, t));
      return place.handL.distanceTo(place.handR);
    });
    assert.ok(Math.max(...widths) - Math.min(...widths) < 0.12, `${id} ${widths.map((w) => w.toFixed(2))}`);
  }
});

test('la postura de pie deja cada hueso en su sitio', () => {
  const { place } = applyPose(createRig(), {});
  for (const id of BONES.filter((bone) => !/arm|fore|hand|clav|grip|tip|thumb/.test(bone))) {
    assert.ok(near(place[id], JOINTS[id][1], 0.015), id);
  }
});

test('ningún hueso cambia de largo y nada se hunde en el suelo', () => {
  const rig = createRig();
  const length = (place, id) => place[id].distanceTo(place[JOINTS[id][0]]);
  const { place: standing } = applyPose(rig, {});
  for (const [id, move] of Object.entries(ALL_MOVES)) {
    for (const t of steps) {
      const { place } = applyPose(rig, getPose(move, t));
      for (const bone of BONES) {
        assert.ok(Object.values(place[bone]).every(Number.isFinite), `${id} ${bone}`);
        if (JOINTS[bone][0]) assert.ok(Math.abs(length(place, bone) - length(standing, bone)) < 0.002, `${id} ${bone}`);
        assert.ok(place[bone].y > (/hand|fore/.test(bone) ? 0.01 : /grip|tip|thumb/.test(bone) ? -0.01 : 0.03), `${id} ${bone} bajo el suelo`);
      }
    }
  }
});

test('manos y pies llegan a donde se apoyan', () => {
  const rig = createRig();
  for (const [id, move] of Object.entries(ALL_MOVES)) {
    for (const t of steps) {
      const pose = getPose(move, t);
      const { place, spin, pointOn } = applyPose(rig, pose);
      for (const foot of ['footL', 'footR']) if (pose[foot]) assert.ok(near(place[foot], pose[foot].at, 0.01), `${id} ${foot} ${t}`);
      for (const hand of ['handL', 'handR']) {
        const spec = pose[hand];
        if (!spec) continue;
        const target = spec.on ? pointOn(spec.on, spec.at) : { x: spec.at[0], y: spec.at[1], z: spec.at[2] };
        const wrist = place[hand].distanceTo(target);
        assert.ok(wrist < 0.095, `${id} ${hand} ${t}: ${wrist.toFixed(3)}`);
        assert.ok(spin[hand]);
      }
    }
  }
});

test('el movimiento empieza y acaba igual, y se detiene estirado', () => {
  assert.equal(getProgress(0), 0);
  assert.equal(getProgress(1), 0);
  assert.equal(getProgress(0.5), 1);
  assert.equal(getProgress(0, true), 0);
  assert.equal(getProgress(1, true), 0);
  assert.equal(getProgress(STILL, true), 1);
});

test('el modelo móvil tiene una pieza por músculo, con sus huesos, y la silueta de la sombra', () => {
  const glb = readFileSync(new URL('../src/features/body/model/cuerpo-movil.glb', import.meta.url));
  const { nodes, meshes } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
  assert.deepEqual(nodes.map((n) => n.name).sort(), [...Object.keys(MUSCLES), 'hueso', 'resto', 'sombra'].sort());
  for (const { primitives } of meshes) assert.ok('WEIGHTS_0' in primitives[0].attributes && 'JOINTS_0' in primitives[0].attributes);
  // Sin el sombreado de los pliegues (scripts/sombreado.mjs) el cuerpo saldría negro.
  for (const { name, primitives } of meshes) if (name !== 'sombra') assert.ok('_AO' in primitives[0].attributes, name);
});

test('las placas de las máquinas no se salen de su torre', () => {
  for (const [id, { props = [] }] of Object.entries(EXERCISE_MOVES)) {
    const top = Math.max(...props.filter((p) => p.beam).flatMap((p) => p.ends.map(([, [, y]]) => y)));
    for (const { stack, at, rise } of props.filter((p) => p.stack)) assert.ok(at[1] + stack + rise < top - 0.05, id);
  }
});
