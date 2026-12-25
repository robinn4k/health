// Lo que rodea al cuerpo, con figuras simples:
//   { box: tamaño, at, to, turn: grados hacia delante, pad: si va tapizado }, { ball: radio, at, to }
//   { beam: grosor, ends }  perfil cuadrado del chasis
//   { rope: grosor, ends, extra, disc, grip }  palo, banda, cable o barra (con discos, o de goma)
//   { dumbbell: largo, on: hueso, point, axis }
//   { wheel: radio, width, at, axis }  polea, rueda o eje
//   { stack: alto, at, yaw, picked, rise }  torre de placas; suben las `picked` de arriba
// Los extremos son [hueso, punto con el cuerpo de pie] y siguen al hueso; [null,
// punto] no se mueve, y [null, punto, otro] va de uno a otro; una lista de extremos
// es el punto medio entre ellos.
import { BoxGeometry, CylinderGeometry, Group, LatheGeometry, Mesh, SphereGeometry, Vector2, Vector3 } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { createMaterial } from './studio';

const UP = new Vector3(0, 1, 0);
const DISC = 0.022; // medio grosor
const PLATE = 0.036; // de una placa a la siguiente
const RAD = Math.PI / 180;

// Un cilindro con los cantos redondeados y, si se pide, la cara algo hundida.
function rounded(radius, height, edge, dish = 0) {
  const half = height / 2;
  const side = [[0, half - dish], [radius * 0.62, half - dish], [radius * 0.7, half], [radius - edge, half], [radius - edge * 0.3, half - edge * 0.3], [radius, half - edge]];
  const profile = [...side, ...side.map(([x, y]) => [x, -y]).reverse()];
  return new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)).reverse(), 40);
}

// La cabeza de una mancuerna hexagonal, con los cantos en chaflán.
function hexagon(radius, height, edge) {
  const half = height / 2;
  const profile = [[0, -half], [radius - edge, -half], [radius, edge - half], [radius, half - edge], [radius - edge, half], [0, half]];
  const geometry = new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 6).toNonIndexed();
  geometry.computeVertexNormals();
  return geometry;
}

const plates = (from, count) => mergeGeometries(Array.from({ length: count }, (_, i) =>
  new BoxGeometry(0.27, PLATE - 0.006, 0.1).translate(0, from + (i + 0.5) * PLATE, 0)));

// Cada figura añade sus piezas con add(geometría, material) y puede devolver qué
// se mueve: (avance, extremos) => {}.
const SHAPES = {
  box({ box, pad }, add) {
    add(new RoundedBoxGeometry(...box, 3, Math.min(pad ? 0.028 : 0.02, Math.min(...box) * 0.42)), pad ? 'pad' : 'frame');
  },
  ball({ ball }, add) {
    add(new SphereGeometry(ball, 48, 32), 'ball');
  },
  beam({ beam, ends: [[, a], [, b]] }, add) {
    const length = new Vector3(...a).distanceTo(new Vector3(...b)) + beam;
    add(new RoundedBoxGeometry(beam, length, beam, 2, beam * 0.16), 'frame');
  },
  rope({ rope, extra = 0, disc, grip }, add) {
    const bar = add(new CylinderGeometry(rope, rope, 1, 16), rope > 0.006 && !grip ? 'metal' : 'rubber');
    // Con discos, la barra lleva manguitos más gruesos y topes.
    const ends = disc ? [1, -1].map(side => {
      const end = new Group();
      add(new CylinderGeometry(rope * 1.6, rope * 1.6, 0.15, 20), 'metal', end);
      add(rounded(rope * 2.1, 0.02, 0.004), 'metal', end).position.y = side * -0.07;
      add(rounded(disc, DISC * 2, 0.012, 0.008), 'rubber', end).position.y = side * -0.035;
      add(rounded(rope * 2.3, 0.024, 0.005), 'metal', end).position.y = side * 0.005;
      return end;
    }) : [];
    return (_, line) => {
      const length = line + 2 * extra;
      bar.scale.y = length;
      ends.forEach((end, i) => { end.position.y = (i ? -1 : 1) * (length / 2 - 0.06); });
    };
  },
  dumbbell({ dumbbell }, add) {
    add(new CylinderGeometry(0.014, 0.014, dumbbell, 16), 'metal');
    for (const k of [1, -1]) add(hexagon(0.056, 0.066, 0.009), 'rubber').position.y = k * (dumbbell / 2 - 0.02);
  },
  wheel({ wheel, width = 0.026 }, add) {
    const half = width / 2;
    // Con garganta, para el cable.
    const profile = [[0, -half], [wheel, -half], [wheel, -half * 0.7], [wheel * 0.86, 0], [wheel, half * 0.7], [wheel, half], [0, half]];
    add(new LatheGeometry(profile.map(([x, y]) => new Vector2(x, y)), 32), 'rubber');
    add(new CylinderGeometry(wheel * 0.3, wheel * 0.3, width + 0.014, 16), 'metal');
  },
  stack({ stack, picked = 5, rise = 0.4 }, add) {
    const count = Math.round(stack / PLATE);
    add(plates(0, count - picked), 'plate');
    const moving = add(plates((count - picked) * PLATE, picked), 'plate');
    return (progress) => { moving.position.y = rise * progress; };
  },
};
const KINDS = Object.keys(SHAPES);

// Devuelve { object, update(avance, pointOn, colores), dispose }.
export function createProp(prop) {
  const { at, to, turn = 0, yaw = 0, ends, on, point, axis } = prop;
  const object = new Group();
  const materials = {};
  const material = (name) => materials[name] ??= createMaterial(name, name === 'ball' && { transparent: true, opacity: 0.75 });
  const add = (geometry, name, parent = object) => {
    const mesh = new Mesh(geometry, material(name));
    mesh.castShadow = true;
    mesh.receiveShadow = name === 'pad' || name === 'frame' || name === 'ball';
    parent.add(mesh);
    if (parent !== object) object.add(parent);
    return mesh;
  };
  const move = SHAPES[KINDS.find(kind => kind in prop)](prop, add);

  if (at) object.position.fromArray(at);
  if (axis && !on) object.quaternion.setFromUnitVectors(UP, new Vector3(...axis).normalize());
  else object.rotation.set(turn * RAD, yaw * RAD, 0);

  const findEnd = (end, progress, pointOn) => {
    if (Array.isArray(end[0])) return end.reduce((sum, e) => sum.add(findEnd(e, progress, pointOn)), new Vector3()).divideScalar(end.length);
    const [bone, from, goal] = end;
    if (bone) return pointOn(bone, from);
    return goal ? new Vector3(...from).lerp(new Vector3(...goal), progress) : new Vector3(...from);
  };

  return {
    object,
    update(progress, pointOn, colors) {
      for (const name in materials) materials[name].color.set(colors[name === 'ball' ? 'frame' : name]);
      if (to) object.position.fromArray(at).lerp(new Vector3(...to), progress);
      let length = 0;
      if (ends) {
        const [a, b] = ends.map(end => findEnd(end, progress, pointOn));
        const line = b.clone().sub(a);
        length = line.length();
        object.position.copy(a).add(b).multiplyScalar(0.5);
        object.quaternion.setFromUnitVectors(UP, line.normalize());
      }
      if (on) {
        object.position.copy(pointOn(on, point));
        const tip = pointOn(on, point.map((v, i) => v + axis[i]));
        object.quaternion.setFromUnitVectors(UP, tip.sub(object.position).normalize());
      }
      move?.(progress, length);
    },
    dispose() {
      for (const name in materials) materials[name].dispose();
      object.traverse(({ geometry }) => geometry?.dispose());
    },
  };
}
