import { mixPose } from './mixPose.js';

// Los estiramientos que se ven en 3D. Cada uno va de `from` (cómoda) a `to`
// (estirando), pasando por `mid` si el camino no es recto; en `mid` y `to` solo
// está lo que cambia. Las posturas se explican en rig.js.
//
// side:  qué lado se estira: 'L', 'R' o 'LR'; o uno por músculo.
// view:  desde dónde se mira, en grados (0 = de frente, 90 = desde su izquierda).
// focus: altura a la que mira la cámara y cuánto tiene que caber, en metros.
// shift: [x, z] del punto que queda en el centro, si no es el origen.
// props: { box: tamaño, at }, { ball: radio, at, to } o { rope: grosor, ends }.
//        Los extremos son [hueso, punto con el cuerpo de pie] y siguen al hueso.

const FLOOR_FOOT = 0.075; // altura del tobillo con el pie en el suelo
const BALL = 0.275;
const THIGH = 0.433;
const KNEE = 0.05; // altura de la rodilla apoyada

// Los dos lados iguales, en espejo.
const flip = ([x, y, z]) => [-x, y, z];
const both = (part, spec) => ({
  [`${part}L`]: spec,
  [`${part}R`]: Object.fromEntries(Object.entries(spec).map(([key, v]) => [key, Array.isArray(v) ? flip(v) : v.replace(/L$/, 'R')])),
});

// Pelvis de rodillas, con las rodillas en z = 0. lean: cuánto se va atrás la
// cadera; turn: cuánto se inclina el tronco (90 = a cuatro patas); spread:
// cuánto se separa cada rodilla de su cadera.
function kneeling(lean, turn, spread = 0) {
  const [a, b] = [lean, turn].map(degrees => degrees * Math.PI / 180);
  const reach = Math.sqrt(THIGH ** 2 - spread ** 2);
  const y = KNEE + reach * Math.cos(a) + 0.045 * Math.cos(b) + 0.01 * Math.sin(b);
  const z = -reach * Math.sin(a) + 0.045 * Math.sin(b) - 0.01 * Math.cos(b);
  return { at: [0, y, z], turn: [turn, 0, 0] };
}
const SHIN_DOWN = { at: [0.085, 0.06, -0.375], knee: [0, -1, 1], toes: [0.05, 0, -1], sole: [0, 1, 0] };
const PALM_DOWN = { fingers: [0, 0, 1], palm: [0, -1, 0] };
const ON_SIDE = [0, 0, 90]; // tumbado sobre el lado derecho, la cabeza hacia -x

export const STRETCH_MOVES = {
  'estirar-gemelo': {
    side: 'R', seconds: 7, view: 68, focus: [0.8, 1.75],
    props: [{ box: [0.8, 1.6, 0.03], at: [0, 0.8, 0.645] }],
    from: {
      root: { at: [0, 0.885, -0.02], turn: [6, 0, 0] }, lumbar: [2, 0, 0], chest: [2, 0, 0], head: [-4, 0, 0],
      footL: { at: [0.08, FLOOR_FOOT, 0.14] },
      footR: { at: [-0.08, FLOOR_FOOT, -0.3], toes: [-0.02, 0, 1] },
      handL: { at: [0.19, 1.34, 0.615], fingers: [-0.1, 1, 0], palm: [0, 0, 1], elbow: [0.7, -1, 0] },
      handR: { at: [-0.19, 1.34, 0.615], fingers: [0.1, 1, 0], palm: [0, 0, 1], elbow: [-0.7, -1, 0] },
    },
    to: { root: { at: [0, 0.835, 0.1], turn: [12, 0, 0] } },
  },
  'estirar-femoral': {
    side: 'R', seconds: 7, view: 80, focus: [0.42, 1.75],
    from: {
      root: { at: [0, 0.1, 0], turn: [-90, 0, 0] }, chest: [5, 0, 0], head: [6, 0, 0],
      footL: { at: [0.09, 0.07, 0.845], knee: [0.1, 1, 0], toes: [0.15, 1, 0.1], sole: [0, -0.1, 1] },
      footR: { at: [-0.078, 0.664, 0.195], knee: [0, 1, -1.2], toes: [-0.05, 0.94, -0.34], sole: [0, 0.34, 0.94] },
      handL: { at: [-0.045, 0.65, -0.085], fingers: [-1, 0, 0.15], palm: [0, 0, 1], elbow: [1, 0.2, 0], on: 'thighR' },
      handR: { at: [-0.105, 0.7, -0.085], fingers: [1, 0, 0.15], palm: [0, 0, 1], elbow: [-1, 0.2, 0], on: 'thighR' },
    },
    to: { footR: { at: [-0.078, 0.87, -0.215], toes: [-0.05, 0.2, -1], sole: [0, 1, 0.2] } },
  },
  'estirar-gluteo': {
    side: 'R', seconds: 7, view: -100, focus: [0.68, 1.45],
    props: [{ box: [0.42, 0.4, 0.36], at: [0, 0.2, -0.09] }],
    from: {
      root: { at: [0, 0.485, -0.05], turn: [2, 0, 0] },
      footL: { at: [0.1, FLOOR_FOOT, 0.37] },
      footR: { at: [0.13, 0.555, 0.29], knee: [-1, 0.25, 0.6], toes: [0.1, 0.25, 1], sole: [1, -0.1, 0] },
      handL: { at: [-0.055, 0.16, 0.06], fingers: [-0.4, 0.6, 0.1], palm: [0, 0, -1], elbow: [1, 0, 0], on: 'shinR' },
      handR: { at: [-0.075, 0.44, 0.075], fingers: [0.2, -1, 0], palm: [0, 0, -1], elbow: [-1, 1, 0], on: 'shinR' },
    },
    to: { root: { at: [0, 0.485, -0.05], turn: [24, 0, 0] } },
  },
  'estirar-cuello': {
    side: 'L', seconds: 7, view: 0, focus: [1.42, 0.75],
    from: { neck: [0, 0, 0], head: [0, 0, 0] },
    to: { neck: [0, 0, 14], head: [0, 0, 22] },
  },
  'estirar-hombro-cruzado': {
    side: 'L', seconds: 7, view: 35, focus: [1.35, 0.95],
    from: {
      handL: { at: [-0.18, 1.33, 0.36], fingers: [-1, 0, 0.2], palm: [0, 0, -1], elbow: [0.3, -1, 0.3] },
      handR: { at: [0.262, 1.15, 0.01], fingers: [0.26, 0.65, 0.71], palm: [-1, 0.2, -0.2], elbow: [-0.6, -0.94, -0.3], on: 'armL' },
    },
    to: { handL: { at: [-0.27, 1.36, 0.25] } },
  },
  'estirar-triceps': {
    side: 'L', seconds: 7, view: 150, focus: [1.45, 1.05],
    from: {
      handL: { at: [0.1, 1.45, -0.13], fingers: [-0.2, -1, 0], palm: [0, 0, 1], elbow: [0.6, 1, 0.4] },
      handR: { at: [0.23, 1.64, 0], fingers: [1, 0, -0.2], palm: [0, -1, -0.3], elbow: [-1, 0.6, 0.2] },
    },
    to: { handL: { at: [0.06, 1.4, -0.14], elbow: [0.2, 1, 0] }, handR: { at: [0.17, 1.67, -0.05] } },
  },
  'estirar-hombro-y-pecho': {
    side: 'LR', seconds: 8, view: 35, focus: [1.33, 1.3],
    props: [{ rope: 0.011, extra: 0.08, ends: [['handL', [0.262, 0.82, 0.085]], ['handR', [-0.262, 0.82, 0.085]]] }],
    from: { ...both('hand', { at: [0.4, 0.94, 0.2], fingers: [0, -1, 0.1], palm: [0, 0.1, -1], elbow: [0.6, 0, -1] }) },
    mid: { ...both('hand', { at: [0.42, 1.43, 0.45], fingers: [0, 0.1, 1], palm: [0, -1, 0.1], elbow: [1, -0.6, 0] }) },
    to: { ...both('hand', { at: [0.44, 1.86, -0.06], fingers: [0, 1, 0.1], palm: [0, -0.1, 1], elbow: [1, 0, -0.4] }) },
  },
  'estirar-pecho-abrir-brazos': {
    side: 'LR', seconds: 7, view: 25, focus: [1.33, 1.6],
    from: { ...both('hand', { at: [0.1, 1.37, 0.6], fingers: [0, 0, 1], palm: [-1, 0, 0], elbow: [0.6, -1, 0] }) },
    mid: { ...both('hand', { at: [0.54, 1.38, 0.41], fingers: [0.7, 0, 0.7], palm: [-0.7, 0, 0.7], elbow: [0.4, -1, -0.4] }) },
    to: { ...both('hand', { at: [0.71, 1.39, -0.12], fingers: [1, 0, -0.2], palm: [0.2, 0, 1], elbow: [0, -0.7, -1] }) },
  },
  'estirar-pecho-pelota': {
    side: 'L', seconds: 7, view: 25, focus: [0.36, 1.35], shift: [0.1, 0.1],
    props: [{ ball: BALL, at: [0.52, BALL, 0.5] }],
    from: {
      root: kneeling(0, 84), ...both('foot', SHIN_DOWN),
      handL: { at: [0.6, 0.545, 0.6], fingers: [0.5, -0.15, 0.9], palm: [-0.1, -1, 0], elbow: [0.3, 1, -0.6] },
      handR: { at: [-0.19, 0.005, 0.5], ...PALM_DOWN, elbow: [-1, 0.2, -0.6] },
    },
    to: { root: kneeling(2, 100), head: [-8, 0, 0] },
  },
  'estirar-antebrazo': {
    side: 'L', seconds: 7, view: 50, focus: [1.33, 1],
    from: {
      handL: { at: [-0.02, 1.33, 0.5], fingers: [0, 0.15, 1], palm: [0, -1, 0.15], elbow: [0.5, -1, 0] },
      handR: { at: [0.271, 0.775, 0.112], fingers: [-1, 0, 0], palm: [0.15, -0.35, -0.92], elbow: [1, 1, 0], on: 'handL' },
    },
    to: { handL: { at: [-0.02, 1.395, 0.44], fingers: [0, 1, -0.2], palm: [0, 0.2, 1] } },
  },
  'estirar-dorsal': {
    side: 'L', seconds: 7, view: 65, focus: [0.34, 1.35], shift: [0, 0.15],
    from: {
      root: kneeling(0, 87), ...both('foot', SHIN_DOWN),
      handL: { at: [0.17, 0.005, 0.68], ...PALM_DOWN, elbow: [1, 0, -0.4] },
      handR: { at: [-0.18, 0.005, 0.46], ...PALM_DOWN, elbow: [-1, 0, -0.8] },
    },
    to: { root: kneeling(27, 100) },
  },
  'estirar-dorsal-banco': {
    side: 'LR', seconds: 7, view: 65, focus: [0.68, 1.6], shift: [0, 0.4],
    props: [{ box: [0.5, 0.98, 0.12], at: [0, 0.49, 0.99] }],
    from: {
      root: { at: [0, 0.875, -0.04], turn: [72, 0, 0] },
      ...both('foot', { at: [0.09, FLOOR_FOOT, -0.06] }),
      ...both('hand', { at: [0.17, 0.985, 0.95], ...PALM_DOWN, elbow: [1, -0.4, 0] }),
    },
    to: { root: { at: [0, 0.87, -0.07], turn: [93, 0, 0] }, chest: [-6, 0, 0] },
  },
  'estirar-dorsal-pelota': {
    side: 'LR', seconds: 7, view: 70, focus: [0.45, 1.65], shift: [0, 0.35],
    props: [{ ball: BALL, at: [0, BALL, 0.52], to: [0, BALL, 0.84] }],
    from: {
      root: kneeling(4, 48), chest: [6, 0, 0], ...both('foot', SHIN_DOWN),
      ...both('hand', { at: [0.09, 0.545, 0.62], fingers: [-0.1, -0.15, 1], palm: [0, -1, -0.15], elbow: [0.7, -1, -0.3] }),
    },
    to: { root: kneeling(-14, 68), chest: [0, 0, 0], ...both('hand', { at: [0.09, 0.545, 0.97], elbow: [1, -0.5, 0] }) },
  },
  'estirar-dorsal-tumbado': {
    side: 'L', seconds: 7, view: 155, focus: [0.3, 1.95], shift: [-0.08, 0],
    from: {
      root: { at: [0, 0.18, 0], turn: ON_SIDE }, lumbar: [0, 0, -3], chest: [0, 0, -5], head: [0, 0, 6],
      footL: { at: [0.72, 0.2, -0.16], knee: [0, 0, 1], toes: [0.3, 0, 1], sole: [1, 0, -0.3] },
      footR: { at: [0.76, 0.07, -0.1], knee: [0, 0, 1], toes: [0.3, 0, 1], sole: [1, 0, -0.3] },
      handL: { at: [-0.28, 0.02, 0.36], fingers: [-0.7, 0, 0.7], palm: [0, -1, 0], elbow: [0.3, 1, 0.2] },
      handR: { at: [-0.99, 0.035, -0.02], fingers: [-1, 0, 0], palm: [0, 1, 0.3], elbow: [0, 0, 1] },
    },
    mid: { handL: { at: [-0.75, 0.33, 0.4], fingers: [-0.7, 0, 0.5], palm: [0.2, -1, 0.1], elbow: [0.3, 1, 0.4] } },
    to: { chest: [0, 0, -2], handL: { at: [-1.05, 0.14, 0.06], fingers: [-1, -0.25, 0], palm: [0.25, -1, 0], elbow: [0, 1, 0.6] } },
  },
  'estirar-espalda-media': {
    side: 'LR', seconds: 7, view: 140, focus: [1.3, 1.05], shift: [0, 0.12],
    from: { ...both('hand', { at: [0.012, 1.25, 0.42], fingers: [-0.25, 0, 1], palm: [-1, 0, -0.25], elbow: [1, -0.5, 0] }) },
    to: { lumbar: [4, 0, 0], chest: [11, 0, 0], head: [8, 0, 0], ...both('hand', { at: [0.012, 1.3, 0.61] }) },
  },
  'estirar-costado': {
    side: 'L', seconds: 7, view: 0, focus: [1.22, 1.25],
    from: {
      root: { at: [0, 0.93, -0.01], turn: [0, 0, 0] },
      handL: { at: [0.045, 1.62, -0.098], fingers: [-1, 0.2, 0], palm: [0, 0, 1], elbow: [1, 0.3, -0.1], on: 'head' },
      handR: { at: [-0.27, 0.81, 0.05], fingers: [-0.05, -1, 0.2], palm: [0.8, 0, 0.6], elbow: [-0.3, 0, -1] },
    },
    to: {
      root: { at: [0.02, 0.93, -0.01], turn: [0, 0, 3] }, lumbar: [0, 0, 11], chest: [0, 0, 13], neck: [0, 0, 4],
      handR: { at: [-0.37, 0.71, 0.05] },
    },
  },
  'estirar-costado-pelota': {
    side: 'L', seconds: 8, view: 0, focus: [0.62, 1.95], shift: [0.12, 0],
    props: [{ ball: BALL, at: [0, BALL, 0] }],
    from: {
      root: { at: [0.29, 0.62, 0], turn: [0, 0, 70] }, lumbar: [0, 0, 6], chest: [0, 0, 6],
      footL: { at: [0.9, 0.085, -0.13], knee: [0.1, 0.3, 1], toes: [0.35, 0, 1], sole: [0.3, -1, 0] },
      footR: { at: [0.87, FLOOR_FOOT, 0.16], knee: [0.1, 0.3, 1], toes: [0.35, 0, 1], sole: [0.2, -1, 0] },
      handL: { at: [0.27, 0.81, 0.06], fingers: [1, -0.3, 0], palm: [-0.3, -1, 0], elbow: [0, 0.6, -1] },
      handR: { at: [-0.36, 0.17, 0.05], fingers: [0, -1, 0.1], palm: [1, 0, 0], elbow: [-1, 0, -0.3] },
    },
    mid: { handL: { at: [-0.16, 1.38, 0.18], fingers: [0, 1, 0.2], palm: [0, -0.2, 1], elbow: [0, 0, -1] } },
    to: { lumbar: [0, 0, 12], chest: [0, 0, 12], handL: { at: [-0.79, 0.78, 0.05], fingers: [-1, -0.1, 0], palm: [0.1, -1, 0.2], elbow: [0, 0.8, -1] } },
  },
  'estirar-cadera-rana': {
    side: 'LR', seconds: 6, view: 135, focus: [0.3, 1.35], shift: [0, 0.1],
    from: {
      root: kneeling(-4, 101, 0.21),
      ...both('foot', { ...SHIN_DOWN, at: [0.3, 0.06, -0.378], knee: [0.6, -1, 1], toes: [0.6, 0, -1] }),
      ...both('hand', { at: [0.13, 0.005, 0.72], ...PALM_DOWN, elbow: [0.2, -1, -0.4] }),
    },
    to: { root: kneeling(15, 98, 0.21) },
  },
  'estirar-cuadriceps': {
    side: 'L', seconds: 7, view: 25, focus: [0.3, 1.75],
    from: {
      root: { at: [0, 0.18, 0], turn: ON_SIDE }, lumbar: [-5, 0, -4], chest: [-6, 0, -9], neck: [0, 0, -4], head: [0, 0, -6],
      footL: { at: [0.09, 0.25, -0.1], knee: [0.6, 0, 1], toes: [0.35, 0, -0.93], sole: [-0.93, 0, -0.35] },
      footR: { at: [0.84, 0.07, 0.03], knee: [0, 0, 1], toes: [0.3, 0, 1], sole: [1, 0, -0.3] },
      handL: { at: [0.092, 0.075, 0.085], fingers: [-1, -0.2, 0], palm: [0, -1, -0.5], elbow: [0, 0.4, 1], on: 'footL' },
      handR: { at: [-0.082, 1.63, 0.01], fingers: [0.1, 1, -0.2], palm: [1, 0, 0], elbow: [-0.4, 1, 0.9], on: 'head' },
    },
    to: { footL: { at: [0.12, 0.25, -0.175], knee: [1, 0, 0.4], toes: [-0.7, 0, -0.7], sole: [-0.7, 0, 0.7] } },
  },
  'estirar-cuadriceps-banda': {
    side: 'L', seconds: 7, view: 75, focus: [0.25, 1.85], shift: [0, -0.05],
    props: [{ rope: 0.006, ends: [['footL', [0.085, 0.03, 0.09]], ['handL', [0.262, 0.82, 0.085]]] }],
    from: {
      root: { at: [0, 0.11, 0], turn: [90, 0, 0] }, neck: [-6, 0, 0],
      footL: { at: [0.08, 0.396, -0.667], knee: [0, -1, -0.6], toes: [0, -0.2, -1], sole: [0, 1, -0.2] },
      footR: { at: [-0.09, 0.075, -0.85], knee: [0, -1, 0], toes: [0, -0.35, -1], sole: [0, 1, -0.35] },
      handL: { at: [0.24, 0.24, 0.5], fingers: [-0.2, 0.7, -0.7], palm: [-1, 0, 0], elbow: [1, 1, 0.4] },
      handR: { at: [-0.03, 0.005, 0.7], fingers: [1, 0, 0.2], palm: [0, -1, 0], elbow: [-1, 0, 0.4] },
    },
    mid: { footL: { at: [0.08, 0.447, -0.467], toes: [0, 0.2, -1], sole: [0, 1, 0.2] } },
    to: { footL: { at: [0.08, 0.379, -0.262], toes: [0, 0.75, -0.65], sole: [0, 0.65, 0.75] }, handL: { at: [0.24, 0.2, 0.68] } },
  },
  'estirar-cuadriceps-cuatro-patas': {
    side: 'R', seconds: 7, view: -70, focus: [0.42, 1.5], shift: [0, 0.12],
    from: {
      root: kneeling(-3, 88), lumbar: [-4, 12, -14], chest: [-6, 26, -24],
      footL: SHIN_DOWN,
      footR: { at: [-0.08, 0.52, -0.13], knee: [0, -1, -1], toes: [0, 1, -0.1], sole: [0, 0.1, 1] },
      handL: { at: [-0.085, 0.045, 0.085], fingers: [-1, 0, 0], palm: [0, -1, -0.5], elbow: [1, 0, 1], on: 'footR' },
      handR: { at: [-0.14, 0.005, 0.5], ...PALM_DOWN, elbow: [-1, 0, -0.8] },
    },
    to: { footR: { at: [-0.08, 0.6, -0.1] } },
  },
  'estirar-cadera-zancada': {
    side: { cuadriceps: 'R', gluteo: 'L' }, seconds: 7, view: -65, focus: [0.72, 1.6],
    from: {
      root: { at: [0, 0.74, -0.04], turn: [2, 0, 0] },
      footL: { at: [0.09, FLOOR_FOOT, 0.38] },
      footR: { at: [-0.09, 0.13, -0.5], knee: [0, -0.3, 1], toes: [0, -0.6, 1], sole: [0, -1, -0.6] },
    },
    to: { root: { at: [0, 0.55, 0.05], turn: [-3, 0, 0] } },
  },
  'estirar-cadera-pelota': {
    side: 'R', seconds: 7, view: -65, focus: [0.75, 1.6],
    props: [{ ball: BALL, at: [0.13, BALL, 0] }],
    from: {
      root: { at: [0, 0.65, -0.02], turn: [4, 0, 0] },
      footL: { at: [0.12, FLOOR_FOOT, 0.42] },
      footR: { at: [-0.15, 0.13, -0.5], knee: [0, -0.3, 1], toes: [0, -0.6, 1], sole: [0, -1, -0.6] },
    },
    to: { root: { at: [0, 0.61, 0.05], turn: [-5, 0, 0] } },
  },
  'estirar-femoral-pelota': {
    side: 'L', seconds: 7, view: 75, focus: [0.72, 1.55], shift: [0, 0.12],
    props: [{ ball: BALL, at: [0, BALL, -0.06] }],
    from: {
      root: { at: [0, 0.63, -0.05], turn: [3, 0, 0] },
      footL: { at: [0.1, 0.06, 0.54], toes: [0.05, 1, 0.4], sole: [0, -0.4, 1] },
      footR: { at: [-0.13, FLOOR_FOOT, 0.27] },
      ...both('hand', { at: [0.085, 0.7, 0.085], fingers: [0, -1, 0], palm: [0, 0, -1], elbow: [1, 0.3, -0.4], on: 'thighL' }),
    },
    to: { root: { at: [0, 0.63, -0.05], turn: [30, 0, 0] }, ...both('hand', { at: [0.085, 0.58, 0.085] }) },
  },
  'estirar-gemelo-punta': {
    side: 'L', seconds: 7, view: 68, focus: [0.8, 1.75], shift: [0, 0.2],
    props: [{ box: [0.8, 1.6, 0.03], at: [0, 0.8, 0.605] }],
    from: {
      root: { at: [0, 0.845, 0.08], turn: [5, 0, 0] },
      footL: { at: [0.08, 0.08, 0.45], toes: [0, 0.8, 1], sole: [0, -1, 0.8] },
      footR: { at: [-0.08, FLOOR_FOOT, -0.08] },
      ...both('hand', { at: [0.18, 1.28, 0.585], fingers: [-0.1, 1, 0], palm: [0, 0, 1], elbow: [0.8, -1, 0] }),
    },
    to: {
      root: { at: [0, 0.895, 0.21], turn: [3, 0, 0] },
      footR: { at: [-0.08, 0.115, -0.05], toes: [-0.047, -0.045, 0.125], sole: [0, -1, -0.36] },
    },
  },
  'estirar-gemelo-banda': {
    side: 'L', seconds: 7, view: 75, focus: [0.35, 1.75],
    props: ['handL', 'handR'].map(hand => ({ rope: 0.006, ends: [['footL', [0.105, 0.005, 0.1]], [hand, [hand === 'handL' ? 0.262 : -0.262, 0.82, 0.085]]] })),
    from: {
      root: { at: [0, 0.1, 0], turn: [-90, 0, 0] }, head: [10, 0, 0],
      footL: { at: [0.085, 0.385, 0.8], knee: [0, 1, 0], toes: [0, 0.5, 0.85], sole: [0, -0.85, 0.5] },
      footR: { at: [-0.1, 0.075, 0.45], knee: [-0.1, 1, 0], toes: [0, 0, 1], sole: [0, -1, 0] },
      ...both('hand', { at: [0.13, 0.3, 0.02], fingers: [-0.3, 0.6, 0.7], palm: [-1, 0, -0.3], elbow: [1, -0.3, 0] }),
    },
    to: { footL: { toes: [0, 1, -0.05], sole: [0, 0.05, 1] }, ...both('hand', { at: [0.15, 0.27, -0.07] }) },
  },
};

// La postura en cada punto del recorrido, de 0 (cómoda) a 1 (estirando). Con
// `mid`, el camino es una curva que pasa por ella a la mitad.
export function getPose({ from, mid, to }, t) {
  const start = merge(from, to, (a) => a);
  const end = merge(from, to);
  if (!mid) return mixPose(start, end, t);
  const middle = mixPose(start, end, 0.5);
  const bend = mixPose(middle, merge(middle, mid), 2);
  return mixPose(mixPose(start, bend, t), mixPose(bend, end, t), t);
}

// Junta dos posturas. Donde están las dos manda `pick`: si no se dice, la segunda.
// Un giro del tronco que solo está en una parte de cero.
function merge(a, b, pick = (_, last) => last) {
  if (b === undefined) return a;
  if (a === undefined) return pick(b.map(() => 0), b);
  if (Array.isArray(b) || typeof b !== 'object') return pick(a, b);
  return Object.fromEntries(Object.keys({ ...a, ...b }).map(key => [key, merge(a[key], b[key], pick)]));
}

// Cuánto se ha estirado (0 a 1) en cada momento (0 a 1): va, se queda y vuelve.
export const getProgress = (t) => ease(t / 0.35) - ease((t - 0.75) / 0.25);
export const STILL = 0.5; // en pausa desde el principio, se ve la postura final

function ease(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}
