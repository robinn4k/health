// Lo que rodea al cuerpo, con figuras simples:
//   { box: tamaño, at, turn: grados hacia delante, pad: si va tapizado }, { ball: radio, at, to }
//   { rope: grosor, ends, extra, disc }  palo, banda, cable o barra (con discos)
//   { dumbbell: largo, on: hueso, point, axis }
// Los extremos son [hueso, punto con el cuerpo de pie] y siguen al hueso; [null,
// punto] no se mueve; y una lista de extremos es el punto medio entre ellos.
import { CylinderGeometry, Group, LatheGeometry, Mesh, SphereGeometry, Vector2, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { createMaterial } from './studio';

const UP = new Vector3(0, 1, 0);
const DISC = 0.022; // medio grosor

// Un cilindro con los cantos redondeados y, si se pide, la cara algo hundida.
function rounded(radius, height, edge, dish = 0) {
  const half = height / 2;
  const side = [[0, half - dish], [radius * 0.62, half - dish], [radius * 0.7, half], [radius - edge, half], [radius - edge * 0.3, half - edge * 0.3], [radius, half - edge]];
  const profile = [...side, ...side.map(([x, y]) => [x, -y]).reverse()];
  return new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)).reverse(), 40);
}

// Devuelve { object, update(avance, pointOn, colores), dispose }.
export function createProp({ box, pad = false, ball, rope, dumbbell, at, to, turn = 0, ends, extra = 0, disc, on, point, axis }) {
  const object = new Group();
  const isThin = Boolean(rope || dumbbell);
  const material = createMaterial(isThin ? 'rubber' : 'pad', ball && { transparent: true, opacity: 0.75 });
  const metal = isThin && createMaterial('metal');
  const add = (geometry, of = material) => {
    const mesh = new Mesh(geometry, of);
    mesh.castShadow = true;
    mesh.receiveShadow = !isThin;
    object.add(mesh);
    return mesh;
  };

  if (box) add(new RoundedBoxGeometry(...box, 3, Math.min(0.02, Math.min(...box) * 0.35)));
  if (ball) add(new SphereGeometry(ball, 48, 32));
  const bar = rope && add(new CylinderGeometry(rope, rope, 1, 16), rope > 0.006 ? metal : material);
  const discs = disc ? [1, -1].map(() => add(rounded(disc, DISC * 2, 0.012, 0.008))) : [];
  if (dumbbell) {
    add(new CylinderGeometry(0.013, 0.013, dumbbell, 16), metal);
    for (const k of [1, -1]) add(rounded(0.052, 0.062, 0.01, 0.004)).position.y = k * (dumbbell / 2 - 0.02);
  }
  if (at) object.position.fromArray(at);
  object.rotation.x = turn * Math.PI / 180;

  const findEnd = (end, pointOn) => {
    if (Array.isArray(end[0])) return end.reduce((sum, e) => sum.add(findEnd(e, pointOn)), new Vector3()).divideScalar(end.length);
    return end[0] ? pointOn(...end) : new Vector3(...end[1]);
  };

  return {
    object,
    update(progress, pointOn, colors) {
      material.color.set(isThin ? colors.rubber : pad ? colors.pad : colors.frame);
      if (metal) metal.color.set(colors.metal);
      if (to) object.position.fromArray(at).lerp(new Vector3(...to), progress);
      if (ends) {
        const [a, b] = ends.map(end => findEnd(end, pointOn));
        const line = b.clone().sub(a);
        const length = line.length() + 2 * extra;
        object.position.copy(a).add(b).multiplyScalar(0.5);
        object.quaternion.setFromUnitVectors(UP, line.normalize());
        bar.scale.y = length;
        discs.forEach((mesh, i) => { mesh.position.y = (i ? -1 : 1) * (length / 2 - 0.06); });
      }
      if (on) {
        object.position.copy(pointOn(on, point));
        const tip = pointOn(on, point.map((v, i) => v + axis[i]));
        object.quaternion.setFromUnitVectors(UP, tip.sub(object.position).normalize());
      }
    },
    dispose() {
      material.dispose();
      if (metal) metal.dispose();
      for (const mesh of object.children) mesh.geometry.dispose();
    },
  };
}
