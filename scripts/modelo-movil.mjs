// Genera src/features/body/model/cuerpo-movil.glb a partir de Écorché: el cuerpo
// con sus músculos repartidos entre los huesos de model/rig.js.
// Uso y paquetes que necesita: docs/modelo-3d.md
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, meshopt, simplifyPrimitive, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as T from 'three';
import fs from 'fs';
import { BONES, JOINTS } from './rig.js';

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const RATIO = Number(process.argv[2]) || 0.12;

const GROUPS = [
  ['pecho', /pectoralis major/], ['hombro-anterior', /Clavicular part of .*deltoid/], ['hombro-lateral', /Acromial part of/], ['hombro-posterior', /Spinal part of/],
  ['triceps', /triceps brachii/], ['biceps', /biceps brachii|brachialis$/],
  ['antebrazo', /brachioradialis|carpi|pronator teres|palmaris|extensor digitorum( \(2\))?$|flexor digitorum superficialis|extensor digiti minimi|(flexor|extensor|abductor) pollicis longus|extensor pollicis brevis$/],
  ['trapecio', /Descending part of .*trapezius/], ['espalda-media', /(Transverse|Ascending) part of .*trapezius|rhomboid|infraspinatus|teres (major|minor)/],
  ['dorsal', /latissimus/], ['lumbar', /thoracolumbar/], ['abdomen', /rectus abdominis|Linea alba/], ['oblicuos', /external oblique/],
  ['gluteo', /gluteus (maximus|medius)/], ['cuadriceps', /rectus femoris|vastus (lateralis|medialis)/],
  ['femoral', /biceps femoris|semitendinosus|semimembranosus/], ['gemelo', /gastrocnemius|soleus/],
];
// No se ven por fuera.
const HIDDEN = /(thoracic|lumbar) vertebra|Ethmoid|Vomer|palatine|concha|lacrimal/;
const EXTRA = /External intercostal|subscapularis|supraspinatus|adductor (brevis|minimus)|popliteus|plantaris|flexor hallucis longus|semispinalis capitis|splenius cervicis|deep part of masseter/;

// Qué huesos pueden mover cada pieza. Con uno solo, va rígida.
const BONES_OF = [
  [/clavicle|scapula/, ['clav']], [/humerus/, ['arm']], [/ulna$/, ['fore']], [/radius/, ['fore', 'fore2']],
  [/metacarpal|of .*(finger|thumb)|capitate|hamate|lunate|pisiform|scaphoid|trapezium|trapezoid|triquetr/, ['hand']],
  [/hip bone|Sacrum|occyx/, ['pelvis']], [/femur/, ['thigh']], [/patella|tibia$|fibula$/, ['shin']],
  [/toe|metatarsal|calcaneus|cuboid|cuneiform|Navicular|talus/, ['foot']],
  [/ rib|costal|sternum|Manubrium|Xiphoid|serratus|intercostal/i, ['chest']],
  [/deltoid|supraspinatus|coracobrachialis/, ['clav', 'arm']],
  [/pectoralis major|latissimus/, ['chest', 'arm']],
  [/infraspinatus|teres (major|minor)|subscapularis/, ['clav', 'arm']],
  [/trapezius|rhomboid|levator scapulae/, ['chest', 'clav', 'neck', 'head']],
  [/triceps brachii|biceps brachii/, ['clav', 'arm', 'fore']], [/brachialis$|anconeus/, ['arm', 'fore']],
  [/of hand|(flexor|abductor) pollicis brevis|of wrist/i, ['hand']],
  [/of foot|hallucis brevis|digitorum brevis|abductor hallucis/, ['foot']],
  [/brachioradialis|carpi|pronator|palmaris|digitorum superficialis|extensor digitorum( \(2\))?$|digiti minimi$|pollicis/, ['arm', 'fore', 'fore2', 'hand']],
  [/gluteus/, ['pelvis', 'thigh']], [/adductor|pectineus/, ['pelvis', 'thigh']],
  [/femoris|semitendinosus|semimembranosus|gracilis|sartorius|iliotibial|tensor fasciae|vastus/, ['pelvis', 'thigh', 'shin']],
  [/gastrocnemius|plantaris|popliteus/, ['thigh', 'shin', 'foot']],
  [/soleus|calcaneal|tibialis|fibularis|digitorum longus|hallucis longus/, ['shin', 'foot']],
  [/oblique|rectus abdominis|Linea alba|thoracolumbar/, ['pelvis', 'lumbar', 'chest']],
  [/cervical vertebra|disk of axis/, ['chest', 'neck']], [/^Atlas|^Axis/, ['neck']],
  [/sternocleido|splenius|hyoid|semispinalis/, ['chest', 'neck', 'head']],
];

// Por dónde pasa cada hueso, para repartir según lo cerca que esté un punto.
const CENTER = { pelvis: [[0, 0.85, 0], [0, 1.04, 0]], lumbar: [[0, 1.08, 0], [0, 1.18, 0]], chest: [[0, 1.22, 0], [0, 1.4, 0]], neck: [[0, 1.45, 0], [0, 1.52, 0]], head: [[0, 1.56, 0], [0, 1.68, 0]] };
const SIDE = { clav: [[0.05, 1.41, 0], [0.155, 1.4, -0.01]], arm: [[0.175, 1.36, -0.005], [0.217, 1.13, -0.013]], fore: [[0.221, 1.105, -0.012], [0.234, 1.02, 0.006]], fore2: [[0.239, 0.985, 0.014], [0.252, 0.895, 0.034]], hand: [[0.255, 0.87, 0.043], [0.275, 0.76, 0.095]], thigh: [[0.077, 0.84, 0], [0.073, 0.475, -0.004]], shin: [[0.073, 0.43, -0.006], [0.068, 0.1, -0.005]], foot: [[0.068, 0.05, -0.01], [0.11, 0.015, 0.1]] };
const SHARPNESS = { default: 60, clav: 45, neck: 50, lumbar: 28 };
const segment = new T.Line3(), near = new T.Vector3();

// La mano se reparte entre palma, dedos y pulgar.
function getWeights(name, p) {
  const weights = getBodyWeights(name, p);
  const i = weights.findIndex(([bone]) => bone.startsWith('hand'));
  if (i < 0) return weights;
  const [[hand, amount]] = weights.splice(i, 1);
  const side = hand.slice(-1);
  const [bend, end, thumb] = getHandShares(name, near.set(Math.abs(p.x), p.y, p.z));
  return [...weights, [hand, amount * (1 - bend) * (1 - thumb)], [`grip${side}`, amount * bend * (1 - end)], [`tip${side}`, amount * bend * end], [`thumb${side}`, amount * thumb]];
}
const past = (p, bone, next) => {
  const [a, b] = [bone, next].map(point => new T.Vector3(...point));
  return p.clone().sub(a).dot(b.sub(a).normalize());
};
const [KNUCKLE, MIDDLE] = [JOINTS.gripL[1], JOINTS.tipL[1]];
function getHandShares(name, p) {
  if (/phalanx of thumb/.test(name)) return [0, 0, 1];
  if (/pollicis/.test(name)) return [0, 0, smooth(-0.008, 0.01, past(p, JOINTS.thumbL[1], [0.315, 0.81, 0.085]))];
  if (/Proximal phalanx/.test(name)) return [1, 0, 0];
  if (/(Middle|Distal) phalanx/.test(name)) return [1, 1, 0];
  if (/metacarpal/.test(name)) return [0, 0, 0];
  return [smooth(-0.008, 0.008, past(p, KNUCKLE, MIDDLE)), smooth(-0.007, 0.007, past(p, MIDDLE, [0.272, 0.745, 0.1])), 0];
}

function getBodyWeights(name, p) {
  const chain = BONES_OF.find(([names]) => names.test(name))?.[1] ?? ['head'];
  const side = p.x >= 0 ? 'L' : 'R';
  const entries = chain.map(bone => {
    if (CENTER[bone]) {
      // En el tronco manda la altura, no lo lejos que esté del centro.
      const [a, b] = CENTER[bone];
      return [bone, Math.max(0, a[1] - p.y, p.y - b[1]), SHARPNESS[bone] ?? SHARPNESS.default];
    }
    const [a, b] = SIDE[bone];
    segment.start.set(...a); segment.end.set(...b);
    if (side === 'R') { segment.start.x *= -1; segment.end.x *= -1; }
    segment.closestPointToPoint(p, true, near);
    return [bone + side, near.distanceTo(p), SHARPNESS[bone] ?? SHARPNESS.default];
  });
  if (/pectoralis major|latissimus/.test(name)) return insertion(p, side, 'chest', [0.185, 1.32, 0.005]);
  if (/infraspinatus|teres (major|minor)|subscapularis|supraspinatus/.test(name)) return insertion(p, side, `clav${side}`, [0.18, 1.35, 0]);
  if (/deltoid|coracobrachialis/.test(name)) {
    const t = smooth(1.43, 1.25, p.y);
    return [[`clav${side}`, 1 - t], [`arm${side}`, t]];
  }
  if (/trapezius|rhomboid|levator scapulae/.test(name)) return shoulderBlade(p, side);
  if (/gluteus|adductor|pectineus|femoris|semi(tend|memb)|gracilis|sartorius|iliotibial|tensor fasciae/.test(name) && p.y > 0.6) {
    // En la cadera, por altura: el muslo no arrastra la cintura.
    const t = smooth(0.96, 0.8, p.y);
    return [['pelvis', 1 - t], [`thigh${side}`, t]];
  }
  const best = Math.min(...entries.map(e => e[1]));
  const weights = entries.map(([bone, d, k]) => [bone, Math.exp(-(d - best) * k)]);
  return weights;
}
function smooth(from, to, x) { const t = Math.min(1, Math.max(0, (x - from) / (to - from))); return t * t * (3 - 2 * t); }
// Músculos del tronco que acaban en el brazo: solo lo siguen cerca de donde se agarran.
function insertion(p, side, base, [x, y, z]) {
  const d = near.set(side === 'L' ? x : -x, y, z).distanceTo(p);
  const t = smooth(0.13, 0.015, d);
  const low = base === 'chest' ? smooth(1.16, 1.06, p.y) : 0;
  return [[`arm${side}`, t * 0.9], [`clav${side}`, t * 0.1], ['lumbar', (1 - t) * low], [base, (1 - t) * (1 - low)]];
}
function shoulderBlade(p, side) {
  const out = smooth(0.03, 0.12, Math.abs(p.x)) * smooth(1.2, 1.32, p.y);
  const up = smooth(1.42, 1.5, p.y);
  const top = smooth(1.5, 1.57, p.y);
  return [[`clav${side}`, out * (1 - up)], ['chest', (1 - out) * (1 - up)], ['neck', up * (1 - top)], ['head', top]];
}

const layers = Object.fromEntries(JSON.parse(fs.readFileSync('ecorche.structures.json')).map(s => [s.name, s.layer]));
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read('ecorche.meshopt.glb');
await doc.transform(dequantize());

const groups = {};
for (const node of doc.getRoot().listNodes()) {
  const name = node.getName().replace(/\b(left|right) /ig, '');
  const layer = layers[node.getName()];
  if (!node.getMesh() || HIDDEN.test(name)) continue;
  const isBone = layer === 'skeleton';
  if (!isBone && !/superficial/.test(layer) && !EXTRA.test(name) && !/rhomboid/.test(name)) continue;
  const id = GROUPS.find(([, names]) => names.test(name))?.[0] ?? (isBone ? 'hueso' : 'resto');
  const group = groups[id] ??= { pos: [], nor: [], joints: [], weights: [], idx: [] };
  const matrix = new T.Matrix4().fromArray(node.getWorldMatrix());
  const normalMatrix = new T.Matrix3().getNormalMatrix(matrix);
  const v = new T.Vector3();
  for (const p of node.getMesh().listPrimitives()) {
    for (const s of p.listSemantics()) if (s !== 'POSITION' && s !== 'NORMAL') p.setAttribute(s, null);
    weldPrimitive(p);
    simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio: RATIO, error: 0.004 });
    const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), start = group.pos.length / 3;
    for (let i = 0; i < P.getCount(); i++) {
      v.fromArray(P.getElement(i, [])).applyMatrix4(matrix);
      group.pos.push(v.x, v.y, v.z);
      const top = getWeights(name, v).filter(w => w[1] > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 4);
      const sum = top.reduce((s, w) => s + w[1], 0);
      for (let k = 0; k < 4; k++) {
        group.joints.push(top[k] ? BONES.indexOf(top[k][0]) : 0);
        group.weights.push(top[k] ? top[k][1] / sum : 0);
      }
      group.nor.push(...v.fromArray(N.getElement(i, [])).applyMatrix3(normalMatrix).normalize().toArray());
    }
    for (const i of p.getIndices().getArray()) group.idx.push(start + i);
  }
}

const out = new Document();
const buffer = out.createBuffer();
const scene = out.createScene();
let total = 0;
for (const [id, g] of Object.entries(groups)) {
  const accessor = (type, array) => out.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  scene.addChild(out.createNode(id).setMesh(out.createMesh(id).addPrimitive(out.createPrimitive()
    .setAttribute('POSITION', accessor('VEC3', new Float32Array(g.pos)))
    .setAttribute('NORMAL', accessor('VEC3', new Float32Array(g.nor)))
    .setAttribute('JOINTS_0', accessor('VEC4', new Uint8Array(g.joints)))
    .setAttribute('WEIGHTS_0', accessor('VEC4', new Float32Array(g.weights)))
    .setIndices(accessor('SCALAR', new Uint32Array(g.idx))))));
  total += g.idx.length / 3;
}
out.getRoot().getAsset().copyright = 'Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0. Modified.';
await out.transform(meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await io.write('cuerpo-movil.glb', out);
console.log(total, 'triángulos', fs.statSync('cuerpo-movil.glb').size, 'bytes', Object.keys(JOINTS).length, 'huesos');
