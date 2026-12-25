// Los estiramientos que se ven en 3D. Cada uno va de `from` (cómoda) a `to`
// (estirando); en `to` solo está lo que cambia. Las posturas se explican en rig.js.
//
// side:  qué lado se estira, L o R.
// view:  desde dónde se mira, en grados (0 = de frente, 90 = desde su izquierda).
// focus: altura a la que mira la cámara y cuánto tiene que caber, en metros.
// props: cajas que hacen de suelo, pared o asiento: { at: centro, size }.

const FLOOR_FOOT = 0.075; // altura del tobillo con el pie en el suelo

export const STRETCH_MOVES = {
  'estirar-gemelo': {
    side: 'R', seconds: 7, view: 68, focus: [0.8, 1.75],
    props: [{ at: [0, 0.8, 0.645], size: [0.8, 1.6, 0.03] }],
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
    props: [{ at: [0, 0.2, -0.09], size: [0.42, 0.4, 0.36] }],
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
};

// La postura final entera: `from` con los cambios de `to`.
export const getEndPose = ({ from, to }) => merge(from, to);

function merge(a, b) {
  if (b === undefined) return a;
  if (a === undefined || Array.isArray(b) || typeof b !== 'object') return b;
  return Object.fromEntries(Object.keys({ ...a, ...b }).map(key => [key, merge(a[key], b[key])]));
}

// Cuánto se ha estirado (0 a 1) en cada momento (0 a 1): va, se queda y vuelve.
export const getProgress = (t) => ease(t / 0.35) - ease((t - 0.75) / 0.25);
export const STILL = 0.5; // en pausa desde el principio, se ve la postura final

function ease(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}
