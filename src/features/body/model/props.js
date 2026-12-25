// Lo que rodea al cuerpo, con figuras simples:
//   { box: tamaño, at, turn: grados hacia delante }, { ball: radio, at, to }
//   { rope: grosor, ends, extra, disc }  palo, banda, cable o barra (con discos)
//   { dumbbell: largo, on: hueso, point, axis }
// Los extremos son [hueso, punto con el cuerpo de pie] y siguen al hueso; [null,
// punto] no se mueve; y una lista de extremos es el punto medio entre ellos.
import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshLambertMaterial, SphereGeometry, Vector3 } from 'three';

const UP = new Vector3(0, 1, 0);
const DISC = 0.022; // medio grosor

// Devuelve { object, update(avance, pointOn, colores), dispose }.
export function createProp({ box, ball, rope, dumbbell, at, to, turn = 0, ends, extra = 0, disc, on, point, axis }) {
  const object = new Group();
  const isSolid = Boolean(rope || dumbbell);
  const material = new MeshLambertMaterial(isSolid ? {} : { transparent: true, opacity: 0.6 });
  const add = (geometry) => {
    const mesh = new Mesh(geometry, material);
    object.add(mesh);
    return mesh;
  };

  if (box) add(new BoxGeometry(...box));
  if (ball) add(new SphereGeometry(ball, 48, 32));
  const bar = rope && add(new CylinderGeometry(rope, rope, 1, 12));
  const discs = disc ? [1, -1].map(() => add(new CylinderGeometry(disc, disc, DISC * 2, 40))) : [];
  if (dumbbell) {
    add(new CylinderGeometry(0.013, 0.013, dumbbell, 12));
    for (const k of [1, -1]) add(new CylinderGeometry(0.052, 0.052, 0.06, 24)).position.y = k * (dumbbell / 2 - 0.02);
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
      material.color.set(isSolid ? colors.rope : colors.resto);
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
      for (const mesh of object.children) mesh.geometry.dispose();
    },
  };
}
