// Esqueleto articulado del cuerpo: dónde está cada articulación y cómo se coloca
// una postura. Medidas en metros, las del modelo de pie, mirando a +z. La
// izquierda del cuerpo es +x. Si cambian los huesos, hay que volver a generar
// cuerpo-movil.glb (docs/modelo-3d.md).
import { Bone, Euler, Group, MathUtils, Matrix4, Quaternion, Skeleton, Vector3 } from 'three';

const vec = (a) => new Vector3(...a);

// [padre, posición]. `fore2` es la mitad del antebrazo, que reparte el giro de la mano.
// `grip` y `tip` son los nudillos y la mitad de los dedos, los cuatro a la vez.
export const JOINTS = {
  pelvis: [null, [0, 0.93, -0.01]],
  lumbar: ['pelvis', [0, 1.06, -0.03]],
  chest: ['lumbar', [0, 1.2, -0.04]],
  neck: ['chest', [0, 1.43, -0.025]],
  head: ['neck', [0, 1.54, -0.005]],
};
for (const [side, k] of [['L', 1], ['R', -1]]) {
  Object.assign(JOINTS, {
    [`clav${side}`]: ['chest', [0.03 * k, 1.395, 0.02]],
    [`arm${side}`]: [`clav${side}`, [0.165 * k, 1.385, -0.005]],
    [`fore${side}`]: [`arm${side}`, [0.22 * k, 1.118, -0.015]],
    [`fore2${side}`]: [`fore${side}`, [0.237 * k, 1, 0.011]],
    [`hand${side}`]: [`fore2${side}`, [0.253 * k, 0.883, 0.037]],
    [`grip${side}`]: [`hand${side}`, [0.26 * k, 0.802, 0.06]],
    [`tip${side}`]: [`grip${side}`, [0.262 * k, 0.772, 0.08]],
    [`thumb${side}`]: [`hand${side}`, [0.3 * k, 0.845, 0.068]],
    [`thigh${side}`]: ['pelvis', [0.078 * k, 0.885, 0]],
    [`shin${side}`]: [`thigh${side}`, [0.073 * k, 0.452, -0.005]],
    [`foot${side}`]: [`shin${side}`, [0.068 * k, 0.075, -0.005]],
  });
}
export const BONES = Object.keys(JOINTS);
const at = Object.fromEntries(BONES.map(id => [id, vec(JOINTS[id][1])]));

export function createRig() {
  const root = new Group();
  const bones = {};
  for (const id of BONES) {
    const [parent] = JOINTS[id];
    bones[id] = new Bone();
    bones[id].name = id;
    bones[id].position.copy(at[id]);
    if (parent) bones[id].position.sub(at[parent]);
    (parent ? bones[parent] : root).add(bones[id]);
  }
  root.updateMatrixWorld(true);
  return { root, bones, skeleton: new Skeleton(BONES.map(id => bones[id])) };
}

// Giro que lleva unos ejes (una dirección y otra que orienta) a otros.
function basis(direction, towards) {
  const y = direction.clone().normalize();
  const x = new Vector3().crossVectors(y, towards).normalize();
  return new Quaternion().setFromRotationMatrix(new Matrix4().makeBasis(x, y, new Vector3().crossVectors(x, y)));
}
const turnBetween = (fromDir, fromTowards, toDir, toTowards) => (
  basis(toDir, toTowards).multiply(basis(fromDir, fromTowards).invert())
);

const rotation = (degrees = [0, 0, 0]) => (
  new Quaternion().setFromEuler(new Euler(...degrees.map(MathUtils.degToRad), 'YXZ'))
);

const FINGERS = vec([0.022, -0.123, 0.058]);
const PALM = vec([-0.15, 0.35, 0.92]);
const TOES = vec([0.047, 0, 0.125]);
const DOWN = vec([0, -1, 0]);
const PALM_AHEAD = 0.075; // de la muñeca al centro de la palma
const PALM_DEPTH = 0.016;
const mirror = (v, k) => new Vector3(v.x * k, v.y, v.z);

// Coloca el esqueleto en una postura:
//   root:  { at: dónde está la pelvis, turn: grados }
//   shrug: grados que suben los hombros
//   lumbar, chest, neck, head: grados respecto al de debajo
//   footL, footR: { at: tobillo, knee: hacia dónde apunta la rodilla, toes, sole }
//   handL, handR: { at: centro de la palma, elbow: hacia dónde apunta el codo,
//                   fingers, palm: hacia dónde miran, on: hueso,
//                   grip: 1 cerrada, 0 suelta, -0.5 plana }
// Con `on`, los datos son los del cuerpo de pie y siguen a ese hueso: así una
// mano no se separa de donde agarra. Sin mano, el brazo cuelga.
export function applyPose({ bones, root }, pose) {
  const spin = {}; // giro de cada hueso respecto al cuerpo de pie
  const place = { pelvis: vec(pose.root?.at ?? JOINTS.pelvis[1]) };
  const pointOn = (id, v) => v.clone().sub(at[id]).applyQuaternion(spin[id]).add(place[id]);
  const follow = (id, turn) => {
    place[id] = pointOn(JOINTS[id][0], at[id]);
    spin[id] = turn;
  };

  spin.pelvis = rotation(pose.root?.turn);
  for (const id of ['lumbar', 'chest', 'neck', 'head']) {
    follow(id, spin[JOINTS[id][0]].clone().multiply(rotation(pose[id])));
  }

  for (const [side, k] of [['L', 1], ['R', -1]]) {
    const foot = pose[`foot${side}`] ?? {};
    const [thigh, shin, ankle] = ['thigh', 'shin', 'foot'].map(part => part + side);
    follow(thigh, spin.pelvis);
    const knee = vec(foot.knee ?? [0.12 * k, 0, 1]);
    const ankleAt = foot.at ? vec(foot.at) : at[ankle];
    bend([thigh, shin, ankle], ankleAt, knee, new Vector3(0, 0, 1), follow, place);
    follow(ankle, turnBetween(mirror(TOES, k), DOWN, vec(foot.toes ?? [0.047 * k, 0, 0.125]), vec(foot.sole ?? [0, -1, 0])));
  }

  for (const [side, k] of [['L', 1], ['R', -1]]) {
    const [clavicle, arm, fore, fore2, hand] = ['clav', 'arm', 'fore', 'fore2', 'hand'].map(part => part + side);
    const spec = pose[hand] ?? { at: [0.27 * k, 0.81, 0.07], elbow: [0.15 * k, 0, -1], fingers: [0.05 * k, -1, 0.25], palm: [-0.8 * k, 0, 0.6], on: 'chest', grip: 0.3 };
    const { on, grip = 0 } = spec;
    const direction = (v) => (on ? vec(v).applyQuaternion(spin[on]) : vec(v));
    const fingers = direction(spec.fingers).normalize();
    const palm = direction(spec.palm);
    palm.addScaledVector(fingers, -palm.dot(fingers)).normalize();
    const wrist = (on ? pointOn(on, vec(spec.at)) : vec(spec.at))
      .addScaledVector(fingers, -PALM_AHEAD).addScaledVector(palm, -PALM_DEPTH);

    // Al subir el brazo, el hombro sube y acompaña.
    follow(clavicle, spin.chest);
    const reach = wrist.clone().sub(pointOn(clavicle, at[arm])).applyQuaternion(spin.chest.clone().invert()).normalize();
    const lift = MathUtils.clamp(reach.y + 0.35, 0, 1.35) * 24 + (pose.shrug ?? 0);
    const forward = MathUtils.clamp(reach.z, -0.4, 1) * 14 + MathUtils.clamp(-reach.x * k, 0, 1) * 10;
    spin[clavicle] = spin.chest.clone().multiply(rotation([0, -forward * k, lift * k]));

    const elbow = direction(spec.elbow);
    follow(arm, spin.chest);
    bend([arm, fore, hand], wrist, elbow, new Vector3(0, 0, -1), follow, place);
    const turned = turnBetween(mirror(FINGERS, k), mirror(PALM, k), fingers, palm);
    const twist = twistAround(spin[fore].clone().invert().multiply(turned), at[hand].clone().sub(at[fore]).normalize());
    follow(fore2, spin[fore].clone().multiply(new Quaternion().slerp(twist, 0.6)));
    follow(hand, turned);
    const curl = (id, degrees) => follow(id + side, spin[JOINTS[id + side][0]].clone().multiply(rotation(degrees)));
    curl('grip', [-55 * grip, 0, 0]);
    curl('tip', [-85 * grip, 0, 0]);
    curl('thumb', [-25 * grip, 0, -50 * grip * k]);
  }

  bones.pelvis.position.copy(place.pelvis);
  for (const id of BONES) {
    const [parent] = JOINTS[id];
    bones[id].quaternion.copy(spin[id]);
    if (parent) bones[id].quaternion.premultiply(spin[parent].clone().invert());
  }
  root.updateMatrixWorld(true);
  return { place, spin, pointOn: (id, v) => pointOn(id, vec(v)) };
}

// Dobla dos huesos para que el extremo llegue a `target`, con la articulación
// de en medio hacia `towards`.
function bend([upper, lower, end], target, towards, restTowards, follow, place) {
  const a = at[lower].distanceTo(at[upper]);
  const b = at[end].distanceTo(at[lower]);
  const line = target.clone().sub(place[upper]);
  const length = MathUtils.clamp(line.length(), Math.abs(a - b) + 0.001, (a + b) * 0.9999);
  line.normalize();
  const side = towards.clone().addScaledVector(line, -towards.dot(line)).normalize();
  const along = (a * a - b * b + length * length) / (2 * length);
  const middle = place[upper].clone().addScaledVector(line, along).addScaledVector(side, Math.sqrt(Math.max(0, a * a - along * along)));
  const tip = place[upper].clone().addScaledVector(line, length);
  follow(upper, turnBetween(at[lower].clone().sub(at[upper]), restTowards, middle.clone().sub(place[upper]), side));
  follow(lower, turnBetween(at[end].clone().sub(at[lower]), restTowards, tip.sub(middle), side));
}

// La parte de un giro que va alrededor de un eje.
function twistAround(q, axis) {
  const amount = new Vector3(q.x, q.y, q.z).dot(axis);
  const twist = new Quaternion(axis.x * amount, axis.y * amount, axis.z * amount, q.w);
  return twist.length() < 1e-6 ? new Quaternion() : twist.normalize();
}
