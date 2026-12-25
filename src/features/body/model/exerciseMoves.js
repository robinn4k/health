// Los ejercicios que se ven en 3D. Funcionan como los estiramientos
// (stretchMoves.js): `from` es el principio y `to`, el final del esfuerzo
// (en la sentadilla, abajo).
// Sin `side` trabajan los dos lados. Las posturas siguen los pasos y la imagen.
import { both, FLOOR_FOOT, GRIP } from './poses.js';

const BAR = 0.012;
const CABLE = 0.004;
const HANDS = [['handL', GRIP.handL], ['handR', GRIP.handR]];
const lift = (move) => ({ isLift: true, seconds: 4, ...move });

// Una mancuerna en cada mano, cruzada en la palma.
const DUMBBELLS = HANDS.map(([on, point]) => ({ dumbbell: 0.17, on, point, axis: [1, 0, 0] }));
const bar = (extra, disc) => ({ rope: BAR, extra, disc, ends: HANDS });
const cable = (from, end = HANDS) => ({ rope: CABLE, ends: [[null, from], end] });

const STANDING = both('foot', { at: [0.11, FLOOR_FOOT, -0.01], toes: [0.06, 0, 0.12] });

export const EXERCISE_MOVES = {
  'press-plano-mancuernas': lift({
    view: 50, focus: [0.62, 1.6], shift: [0, -0.15],
    props: [...DUMBBELLS, { box: [0.28, 0.07, 1.05], at: [0, 0.415, -0.38] }, { box: [0.2, 0.38, 0.06], at: [0, 0.19, -0.02] }, { box: [0.2, 0.38, 0.06], at: [0, 0.19, -0.75] }],
    from: {
      root: { at: [0, 0.55, 0], turn: [-90, 0, 0] },
      ...both('foot', { at: [0.22, FLOOR_FOOT, 0.38], knee: [0.3, 1, 0.6], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.37, 0.8, -0.3], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [0.8, -1, 0.5], grip: 1 }),
    },
    to: { ...both('hand', { at: [0.17, 1.09, -0.41], elbow: [1, -0.2, 0.7] }) },
  }),
  'elevacion-lateral': lift({
    view: 20, focus: [0.92, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, -0.02], turn: [4, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.25, 0.83, 0.05], fingers: [0.05, -1, 0.1], palm: [-1, 0, 0], elbow: [0.3, 0, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.57, 1.01, 0.1], fingers: [0.75, -0.7, 0.1], palm: [-0.7, -0.75, 0], elbow: [0.1, 0.4, -1] }) },
    to: { ...both('hand', { at: [0.71, 1.36, 0.12], fingers: [1, -0.05, 0.15], palm: [-0.05, -1, 0], elbow: [0, 0.4, -1] }) },
  }),
  'extension-triceps-polea': lift({
    view: 60, focus: [1.08, 2.45], shift: [0, 0.2],
    props: [bar(0.05), cable([0, 2.08, 0.42]), { box: [0.14, 2.15, 0.1], at: [0, 1.075, 0.72] }, { box: [0.08, 0.08, 0.36], at: [0, 2.12, 0.55] }],
    from: {
      root: { at: [0, 0.925, -0.04], turn: [8, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.075, 1.22, 0.31], fingers: [-0.3, 0.45, 0.9], palm: [0, -0.9, 0.45], elbow: [0.5, -0.6, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.085, 0.99, 0.3], fingers: [-0.2, -0.35, 0.9], palm: [0, -0.9, -0.35], elbow: [0.4, 0, -1] }) },
    to: { ...both('hand', { at: [0.11, 0.84, 0.19], fingers: [-0.15, -0.9, 0.4], palm: [0, -0.4, -0.9], elbow: [0.3, 0, -1] }) },
  }),
  'jalon-ancho': lift({
    view: 150, focus: [1.1, 2.5], shift: [0, 0.15],
    props: [
      bar(0.1), cable([0, 2.16, 0.12]),
      { box: [0.36, 0.07, 0.36], at: [0, 0.445, -0.03] }, { box: [0.1, 0.41, 0.1], at: [0, 0.205, -0.03] },
      { box: [0.4, 0.09, 0.09], at: [0, 0.69, 0.24] },
      { box: [0.14, 2.2, 0.1], at: [0, 1.1, 0.72] }, { box: [0.08, 0.08, 0.7], at: [0, 2.2, 0.4] },
    ],
    from: {
      root: { at: [0, 0.57, -0.03], turn: [-6, 0, 0] },
      ...both('foot', { at: [0.15, FLOOR_FOOT, 0.32], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.42, 1.5, 0.06], fingers: [0.2, 1, 0], palm: [0, 0, 1], elbow: [0.6, -1, 0.2], grip: 1 }),
    },
    to: { root: { at: [0, 0.57, -0.03], turn: [-16, 0, 0] }, head: [8, 0, 0], ...both('hand', { at: [0.42, 1.09, 0.13], fingers: [0.1, 1, 0.1], palm: [0, -0.1, 1], elbow: [0.4, -1, -0.5] }) },
  }),
  dominadas: lift({
    view: 150, focus: [1.35, 2.6],
    props: [{ rope: 0.016, ends: [[null, [-0.62, 2.22, 0]], [null, [0.62, 2.22, 0]]] }, ...[0.62, -0.62].map(x => ({ box: [0.07, 2.28, 0.07], at: [x, 1.14, 0] }))],
    from: {
      root: { at: [0, 1.21, 0], turn: [0, 0, 0] },
      ...both('foot', { at: [0.07, 0.56, -0.28], toes: [0, -1, -0.2], sole: [0, 0.2, -1] }),
      ...both('hand', { at: [0.32, 2.21, -0.016], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [0.8, -1, 0.4], grip: 1 }),
    },
    to: {
      root: { at: [0, 1.62, -0.13], turn: [-4, 0, 0] }, head: [-6, 0, 0],
      ...both('foot', { at: [0.07, 0.97, -0.41] }), ...both('hand', { elbow: [0.7, -1, 0] }),
    },
  }),
  'curl-biceps-barra': lift({
    view: 40, focus: [0.92, 2.05],
    props: [bar(0.34, 0.14)],
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.23, 0.83, 0.1], fingers: [0, -1, 0.1], palm: [0, 0.1, 1], elbow: [0.2, 0, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.225, 1.13, 0.33], fingers: [0, 0, 1], palm: [0, 1, 0], elbow: [0.1, -1, -0.8] }) },
    to: { ...both('hand', { at: [0.215, 1.37, 0.21], fingers: [0, 0.9, 0.4], palm: [0, 0.4, -0.9], elbow: [0.1, -1, -0.5] }) },
  }),
  'sentadilla-goblet': lift({
    seconds: 5, view: 45, focus: [0.9, 2.05],
    props: [{ dumbbell: 0.22, on: 'chest', point: [0, 1.2, 0.205], axis: [0, 1, 0] }],
    from: {
      root: { at: [0, 0.91, -0.02], turn: [2, 0, 0] }, lumbar: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0],
      ...both('foot', { at: [0.17, FLOOR_FOOT, 0], knee: [0.45, 0.1, 1], toes: [0.08, 0, 0.12] }),
      ...both('hand', { at: [0.056, 1.24, 0.21], fingers: [-0.1, 0.6, 0.8], palm: [-1, 0.2, -0.1], elbow: [0.5, -1, 0], on: 'chest', grip: 0.35 }),
    },
    to: { root: { at: [0, 0.45, -0.21], turn: [24, 0, 0] }, lumbar: [3, 0, 0], neck: [-8, 0, 0], head: [-10, 0, 0] },
  }),
  'puente-pies-banco': lift({
    view: 75, focus: [0.42, 1.75], shift: [0, 0.05],
    props: [{ box: [0.7, 0.07, 0.3], at: [0, 0.385, 0.6] }, { box: [0.6, 0.35, 0.06], at: [0, 0.175, 0.6] }],
    from: {
      root: { at: [0, 0.1, 0], turn: [-90, 0, 0] }, chest: [0, 0, 0], neck: [0, 0, 0], head: [4, 0, 0],
      ...both('foot', { at: [0.09, 0.475, 0.56], knee: [0.05, 1, -0.2], toes: [0.02, 0.8, 0.6], sole: [0, -0.6, 0.8] }),
      ...both('hand', { at: [0.3, 0.01, 0.06], fingers: [0.1, 0, 1], palm: [0, -1, 0], elbow: [1, 0.2, 0], grip: -0.5 }),
    },
    to: { root: { at: [0, 0.345, -0.045], turn: [-122, 0, 0] }, chest: [8, 0, 0], neck: [12, 0, 0], head: [14, 0, 0] },
  }),
};
