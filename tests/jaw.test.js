import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JAW_MOVES, MAX_ANGLE, openPoint } from '../src/features/body/model/jaw.js';

test('al abrir, la mandíbula baja y el cráneo no se mueve', () => {
  const chin = [0, 1.505, 0.09];
  const [x, y, z] = openPoint('mandibula', chin);
  assert.ok(x === 0 && y < chin[1] - 0.015 && z < chin[2]);
  for (const part of ['craneo', 'dientes-arriba']) {
    openPoint(part, chin).forEach((v, i) => assert.ok(Math.abs(v - chin[i]) < 1e-9));
  }
});

test('los movimientos empiezan y acaban igual, sin pasar del límite', () => {
  for (const [id, { at }] of Object.entries(JAW_MOVES)) {
    const start = at(0), end = at(1);
    assert.ok(Math.abs(start.angle - end.angle) < 1e-9 && Math.abs(start.tension - end.tension) < 1e-9, id);
    for (let t = 0; t <= 1; t += 0.05) {
      const { angle, tension } = at(t);
      assert.ok(angle >= 0 && angle <= MAX_ANGLE && tension >= 0 && tension <= 1, id);
    }
  }
  assert.equal(JAW_MOVES.soltar.at(0).angle, 0);
});

test('el modelo de la cabeza tiene las piezas que se mueven', () => {
  const glb = readFileSync(new URL('../src/features/body/model/cabeza.glb', import.meta.url));
  const { nodes } = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)));
  assert.deepEqual(nodes.map((n) => n.name).sort(), ['craneo', 'dientes-abajo', 'dientes-arriba', 'mandibula', 'masetero', 'temporal']);
});
