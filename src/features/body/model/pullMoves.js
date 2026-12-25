// Pull: espalda, hombro posterior y bíceps. Cómo se escribe cada uno, en exerciseMoves.js.
import { bar, cable, DUMBBELLS, HANDLES, hold, levers, lift, pair, SEAT, SEATED, STANDING } from './equipment.js';
import { both, GRIP } from './poses.js';

// La barra alta de dominadas, con sus postes.
const rack = (height) => [
  { rope: 0.016, ends: [[null, [-0.62, height, 0]], [null, [0.62, height, 0]]] },
  ...pair([0.07, height + 0.06, 0.07], [0.62, height / 2 + 0.03, 0]),
];

// Jalón en la polea alta: solo cambia el agarre.
const pulldown = (grips, from, to) => lift({
  view: 150, focus: [1.1, 2.5], shift: [0, 0.15],
  props: [
    ...grips, cable([0, 2.16, 0.12]), ...SEAT,
    { box: [0.4, 0.09, 0.09], at: [0, 0.69, 0.27] },
    { box: [0.14, 2.2, 0.1], at: [0, 1.1, 0.75] }, { box: [0.08, 0.08, 0.7], at: [0, 2.2, 0.43] },
  ],
  from: { ...SEATED, root: { at: [0, 0.57, -0.02], turn: [-6, 0, 0] }, head: [0, 0, 0], ...both('hand', { ...from, grip: 1 }) },
  to: { root: { at: [0, 0.57, -0.02], turn: [-16, 0, 0] }, head: [8, 0, 0], ...both('hand', to) },
});

export const PULL_MOVES = {
  'jalon-ancho': pulldown([bar(0.1)], { at: [0.42, 1.5, 0.06], fingers: [0.2, 1, 0], palm: [0, 0, 1], elbow: [0.6, -1, 0.2] }, { at: [0.42, 1.09, 0.13], fingers: [0.1, 1, 0.1], palm: [0, -0.1, 1], elbow: [0.4, -1, -0.5] }),
  'jalon-normal': pulldown([bar(0.12)], { at: [0.27, 1.55, 0.07], fingers: [0.05, 1, 0], palm: [0, 0, 1], elbow: [0.6, -1, 0.3] }, { at: [0.27, 1.09, 0.15], fingers: [0, 1, 0.1], palm: [0, -0.1, 1], elbow: [0.35, -1, -0.4] }),
  'jalon-estrecho': pulldown([bar(0.02), ...HANDLES], { at: [0.05, 1.55, 0.1], fingers: [0, 1, 0], palm: [-1, 0, 0], elbow: [0.7, -1, 0.4] }, { at: [0.05, 1.08, 0.2], fingers: [0, 1, 0.2], palm: [-1, 0, 0], elbow: [0.5, -1, -0.5] }),
  'extension-espalda': lift({
    seconds: 5, view: 75, focus: [0.75, 1.85], shift: [0, 0.05],
    props: [
      { pad: true, box: [0.36, 0.3, 0.09], at: [0, 0.665, -0.03], turn: 40 }, { box: [0.08, 0.6, 0.08], at: [0, 0.3, 0.02] },
      { box: [0.4, 0.03, 0.3], at: [0, 0.14, -0.56], turn: 40 }, { box: [0.4, 0.07, 0.07], at: [0, 0.32, -0.64], turn: 40 },
      { box: [0.1, 0.05, 1.1], at: [0, 0.025, -0.2] },
    ],
    from: {
      root: { at: [0, 0.845, 0], turn: [105, 0, 0] }, lumbar: [6, 0, 0], chest: [4, 0, 0], neck: [0, 0, 0],
      ...both('foot', { at: [0.09, 0.25, -0.55], knee: [0, -0.6, 0.8], toes: [0.03, -0.64, 0.77], sole: [0, -0.77, -0.64] }),
      handL: { at: [-0.08, 1.31, 0.13], fingers: [-1, 0.5, 0], palm: [0, 0, -1], elbow: [0.5, -1, 0.5], on: 'chest', grip: 0.2 },
      handR: { at: [0.08, 1.26, 0.155], fingers: [1, 0.5, 0], palm: [0, 0, -1], elbow: [-0.5, -1, 0.5], on: 'chest', grip: 0.2 },
    },
    to: { root: { at: [0, 0.895, -0.01], turn: [40, 0, 0] }, lumbar: [0, 0, 0], chest: [0, 0, 0] },
  }),
  'remo-maquina': lift({
    view: 125, focus: [0.8, 1.85], shift: [0, 0.2],
    props: [...HANDLES, ...levers([0.3, 0.3, 0.36]), ...SEAT, { pad: true, box: [0.28, 0.34, 0.08], at: [0, 0.94, 0.23] }, { box: [0.06, 0.06, 0.6], at: [0, 0.94, 0.55] }, { box: [0.7, 1.5, 0.14], at: [0, 0.75, 0.88] }],
    from: {
      ...SEATED, root: { at: [0, 0.57, 0], turn: [6, 0, 0] },
      ...both('hand', { at: [0.22, 0.97, 0.57], fingers: [0, 0, 1], palm: [-1, 0, 0], elbow: [0.4, -0.6, -1], grip: 1 }),
    },
    to: { ...both('hand', { at: [0.27, 0.9, 0.2] }) },
  }),
  dominadas: lift({
    view: 150, focus: [1.35, 2.6],
    props: rack(2.22),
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
  'curl-martillo': lift({
    view: 45, focus: [0.92, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.25, 0.83, 0.06], fingers: [0, -1, 0.1], palm: [-1, 0, 0], elbow: [0.2, 0, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.24, 1.12, 0.32], fingers: [0, 0, 1], elbow: [0.1, -1, -0.8] }) },
    to: { ...both('hand', { at: [0.23, 1.36, 0.21], fingers: [0, 0.9, 0.4], elbow: [0.1, -1, -0.5] }) },
  }),
  'curl-martillo-cruzado': lift({
    side: 'L', eachSide: true, view: 25, focus: [0.92, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.25, 0.83, 0.06], fingers: [0, -1, 0.1], palm: [-1, 0, 0], elbow: [0.2, 0, -1], grip: 1 }),
    },
    mid: { handL: { at: [0.13, 1.1, 0.33], fingers: [-0.4, 0, 0.9], palm: [-0.9, 0, -0.4], elbow: [0.3, -1, -0.6] } },
    to: { handL: { at: [0, 1.27, 0.24], fingers: [-0.8, 0.6, 0.2], palm: [-0.3, -0.1, -1], elbow: [0.4, -1, -0.2] } },
  }),
  'pajaros-banco-inclinado': lift({
    view: 40, focus: [0.7, 1.9], shift: [0, -0.1],
    props: [...DUMBBELLS, { pad: true, box: [0.24, 0.8, 0.07], at: [0, 0.75, 0.09], turn: 50 }, { box: [0.08, 0.72, 0.08], at: [0, 0.36, 0.15] }, { box: [0.1, 0.05, 0.9], at: [0, 0.025, 0.05] }],
    from: {
      root: { at: [0, 0.72, -0.2], turn: [50, 0, 0] }, neck: [-12, 0, 0],
      ...both('foot', { at: [0.15, 0.13, -0.72], toes: [0.04, -0.75, 0.65], sole: [0, -0.65, -0.75] }),
      ...both('hand', { at: [0.2, 0.5, 0.24], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [1, 0, -0.5], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.54, 0.66, 0.24], fingers: [0.7, -0.7, 0], palm: [-0.7, -0.7, 0], elbow: [0.5, 0.6, -0.6] }) },
    to: { ...both('hand', { at: [0.67, 1.03, 0.2], fingers: [1, 0, 0], palm: [0, -1, 0], elbow: [0, 1, -0.6] }) },
  }),
  'aperturas-inversas-polea': lift({
    view: 155, focus: [1.05, 2.5], shift: [0, 0.1],
    props: [
      ...HANDLES, cable([-0.88, 1.95, 0.6], ['handL', GRIP.handL]), cable([0.88, 1.95, 0.6], ['handR', GRIP.handR]),
      ...pair([0.1, 2.05, 0.1], [0.93, 1.025, 0.6]),
    ],
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, ...STANDING,
      handL: { at: [-0.09, 1.42, 0.47], fingers: [-0.5, 0, 0.85], palm: [-0.85, 0, -0.5], elbow: [0.8, -0.8, 0], grip: 1 },
      handR: { at: [0.09, 1.3, 0.47], fingers: [0.5, 0, 0.85], palm: [0.85, 0, -0.5], elbow: [-0.8, -0.8, 0], grip: 1 },
    },
    mid: {
      handL: { at: [0.5, 1.4, 0.42], fingers: [0.6, 0, 0.8], palm: [-0.8, 0, 0.6], elbow: [0.6, -0.6, -0.6] },
      handR: { at: [-0.5, 1.36, 0.42], fingers: [-0.6, 0, 0.8], palm: [0.8, 0, 0.6], elbow: [-0.6, -0.6, -0.6] },
    },
    to: {
      handL: { at: [0.7, 1.38, 0.06], fingers: [1, 0, 0.1], palm: [-0.1, 0, 1], elbow: [0, -0.4, -1] },
      handR: { at: [-0.7, 1.38, 0.06], fingers: [-1, 0, 0.1], palm: [0.1, 0, 1], elbow: [0, -0.4, -1] },
    },
  }),
  'encogimientos-mancuernas': lift({
    view: 150, focus: [0.92, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, shrug: 0, ...STANDING,
      ...both('hand', { at: [0.26, 0.81, 0.02], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [0.3, 0, -1], grip: 1 }),
    },
    to: { shrug: 24, ...both('hand', { at: [0.26, 0.865, 0.02] }) },
  }),
  'encogimientos-polea': lift({
    view: 140, focus: [0.92, 2.05], shift: [0, 0.15],
    props: [bar(0.2), cable([0, 0.12, 0.42]), { box: [0.14, 0.14, 0.14], at: [0, 0.07, 0.42] }, { box: [0.12, 1.6, 0.1], at: [0, 0.8, 0.62] }],
    from: {
      root: { at: [0, 0.925, -0.02], turn: [2, 0, 0] }, shrug: 0, ...STANDING,
      ...both('hand', { at: [0.22, 0.825, 0.14], fingers: [0, -1, 0.1], palm: [0, -0.1, -1], elbow: [0.6, 0, -1], grip: 1 }),
    },
    to: { shrug: 24, ...both('hand', { at: [0.22, 0.88, 0.14] }) },
  }),
  'colgado-pasivo': hold({
    view: 30, focus: [1.17, 2.45],
    props: [...rack(2.08), { box: [0.5, 0.22, 0.3], at: [0, 0.11, 0.06] }],
    from: {
      root: { at: [0, 1.125, 0], turn: [0, 0, 0] }, head: [0, 0, 0],
      ...both('foot', { at: [0.08, 0.295, 0], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.26, 2.07, -0.016], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [1, -0.6, 0.4], grip: 1 }),
    },
    mid: { ...both('foot', { at: [0.08, 0.4, -0.2] }) },
    to: { root: { at: [0, 1.055, 0], turn: [0, 0, 0] }, head: [6, 0, 0], ...both('foot', { at: [0.07, 0.42, -0.3], toes: [0, -1, -0.2], sole: [0, 0.2, -1] }) },
  }),
};
