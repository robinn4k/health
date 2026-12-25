// Pierna y abdomen. Cómo se escribe cada uno, en exerciseMoves.js.
import {
  beam, DUMBBELLS, HANDLES, hold, lift, pulley,
} from './equipment.js';
import { both, FLOOR_FOOT } from './poses.js';

export const LEG_MOVES = {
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
  'sentadilla-mancuernas': lift({
    seconds: 5, view: 55, focus: [0.9, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.915, -0.02], turn: [2, 0, 0] }, neck: [0, 0, 0],
      ...both('foot', { at: [0.15, FLOOR_FOOT, 0], knee: [0.3, 0.1, 1], toes: [0.07, 0, 0.12] }),
      ...both('hand', { at: [0.28, 0.81, 0.02], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [0.4, 0, -1], grip: 1 }),
    },
    to: { root: { at: [0, 0.5, -0.24], turn: [36, 0, 0] }, neck: [-16, 0, 0], ...both('hand', { at: [0.32, 0.31, 0.03] }) },
  }),
  'zancada-atras-mancuernas': lift({
    side: 'L', eachSide: true, seconds: 5, view: 65, focus: [0.88, 2.05], shift: [0, -0.15],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, 0.13], turn: [2, 0, 0] },
      footL: { at: [0.1, FLOOR_FOOT, 0.15], toes: [0.03, 0, 0.12] },
      footR: { at: [-0.1, FLOOR_FOOT, 0.15], toes: [-0.03, 0, 0.12], sole: [0, -1, 0] },
      ...both('hand', { at: [0.27, 0.81, 0.17], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [0.4, 0, -1], grip: 1 }),
    },
    mid: { footR: { at: [-0.1, 0.22, -0.35], toes: [-0.03, -0.4, 0.9], sole: [0, -0.9, -0.4] } },
    to: {
      root: { at: [0, 0.55, -0.27], turn: [6, 0, 0] },
      footR: { at: [-0.1, 0.15, -0.72], toes: [-0.03, -0.87, 0.5], sole: [0, -0.5, -0.87] },
      ...both('hand', { at: [0.29, 0.44, -0.22] }),
    },
  }),
  'subida-banco-mancuernas': lift({
    side: 'L', eachSide: true, seconds: 5, view: 65, focus: [1.05, 2.35], shift: [0, 0.05],
    props: [...DUMBBELLS, { box: [0.6, 0.38, 0.36], at: [0, 0.19, 0.19] }],
    from: {
      root: { at: [0, 0.89, -0.17], turn: [14, 0, 0] },
      footL: { at: [0.1, 0.455, 0.14], toes: [0.03, 0, 0.12] },
      footR: { at: [-0.1, FLOOR_FOOT, -0.22], toes: [-0.03, 0, 0.12] },
      ...both('hand', { at: [0.27, 0.77, -0.03], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [0.4, 0, -1], grip: 1 }),
    },
    mid: { footR: { at: [-0.1, 0.42, -0.2] } },
    to: { root: { at: [0, 1.3, 0.12], turn: [2, 0, 0] }, footR: { at: [-0.1, 0.455, 0.14] }, ...both('hand', { at: [0.27, 1.19, 0.16] }) },
  }),
  'puente-pies-banco': lift({
    view: 75, focus: [0.42, 1.75], shift: [0, 0.05],
    props: [{ pad: true, box: [0.7, 0.07, 0.3], at: [0, 0.385, 0.6] }, ...[0.24, -0.24].flatMap(x => [beam([x, 0.03, 0.6], [x, 0.34, 0.6]), beam([x, 0.03, 0.42], [x, 0.03, 0.78])]), beam([-0.24, 0.32, 0.6], [0.24, 0.32, 0.6])],
    from: {
      root: { at: [0, 0.1, 0], turn: [-90, 0, 0] }, chest: [0, 0, 0], neck: [0, 0, 0], head: [4, 0, 0],
      ...both('foot', { at: [0.09, 0.475, 0.56], knee: [0.05, 1, -0.2], toes: [0.02, 0.8, 0.6], sole: [0, -0.6, 0.8] }),
      ...both('hand', { at: [0.3, 0.01, 0.06], fingers: [0.1, 0, 1], palm: [0, -1, 0], elbow: [1, 0.2, 0], grip: -0.5 }),
    },
    to: { root: { at: [0, 0.345, -0.045], turn: [-122, 0, 0] }, chest: [8, 0, 0], neck: [12, 0, 0], head: [14, 0, 0] },
  }),
  'puente-una-pierna': lift({
    side: 'L', eachSide: true, view: 75, focus: [0.42, 1.8], shift: [0, 0.05],
    from: {
      root: { at: [0, 0.1, 0], turn: [-90, 0, 0] }, chest: [0, 0, 0], neck: [0, 0, 0], head: [4, 0, 0],
      footL: { at: [0.09, FLOOR_FOOT, 0.4], knee: [0.05, 1, 0.3], toes: [0.03, 0, 0.12] },
      footR: { at: [-0.09, 0.42, 0.77], knee: [0, 1, 0], toes: [0, 1, 0.1], sole: [0, -0.1, 1] },
      ...both('hand', { at: [0.3, 0.01, 0.06], fingers: [0.1, 0, 1], palm: [0, -1, 0], elbow: [1, 0.2, 0], grip: -0.5 }),
    },
    to: { root: { at: [0, 0.305, -0.04], turn: [-116, 0, 0] }, chest: [6, 0, 0], neck: [10, 0, 0], head: [14, 0, 0], footR: { at: [-0.09, 0.75, 0.63] } },
  }),
  'gemelos-de-pie': lift({
    view: 125, focus: [0.98, 2.15],
    props: [...DUMBBELLS, { pad: true, box: [0.6, 0.09, 0.3], at: [0, 0.045, 0.2] }],
    from: {
      root: { at: [0, 0.985, -0.02], turn: [1, 0, 0] },
      ...both('foot', { at: [0.09, 0.14, -0.03], toes: [0.03, 0.26, 0.966], sole: [0, -0.966, 0.26] }),
      ...both('hand', { at: [0.26, 0.875, 0.01], fingers: [0, -1, 0], palm: [-1, 0, 0], elbow: [0.4, 0, -1], grip: 1 }),
    },
    to: {
      root: { at: [0, 1.085, 0.06], turn: [1, 0, 0] },
      ...both('foot', { at: [0.09, 0.238, 0.062], toes: [0.03, -0.64, 0.77], sole: [0, -0.77, -0.64] }),
      ...both('hand', { at: [0.26, 0.975, 0.09] }),
    },
  }),
  'plancha-lateral': hold({
    side: 'R', eachSide: true, view: 10, focus: [0.36, 1.75], shift: [0.12, 0],
    from: {
      root: { at: [-0.015, 0.185, 0], turn: [0, 0, 80] }, lumbar: [0, 0, -18], chest: [0, 0, -18], neck: [0, 0, 0],
      footL: { at: [0.835, 0.16, 0], knee: [0, 0, 1], toes: [0, 0.1, 1], sole: [0.968, -0.25, 0] },
      footR: { at: [0.815, 0.075, 0], knee: [0, 0, 1], toes: [0, 0, 1], sole: [0.968, -0.25, 0] },
      handR: { at: [-0.47, 0.045, 0.3], fingers: [0, 0, 1], palm: [0, -1, 0], elbow: [0, -1, -0.2], grip: 0.6 },
      handL: { at: [0.17, 0.97, 0.05], fingers: [-0.3, -0.7, 0.6], palm: [-1, 0, -0.2], elbow: [1, 0, -0.4], on: 'pelvis' },
    },
    to: { root: { at: [0, 0.34, 0], turn: [0, 0, 75.5] }, lumbar: [0, 0, 0], chest: [0, 0, 0] },
  }),
  'press-pallof-polea': lift({
    eachSide: true, view: 35, focus: [0.92, 2.3], shift: [0.42, 0.1],
    props: [...HANDLES, ...pulley({ at: [1.09, 0.3], yaw: 270, exit: [0.95, 1.2, 0.3], height: 1.8 })],
    from: {
      root: { at: [0, 0.905, -0.03], turn: [3, 0, 0] },
      ...both('foot', { at: [0.17, FLOOR_FOOT, 0], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.035, 1.21, 0.2], fingers: [-0.3, 0.3, 1], palm: [-1, 0, -0.3], elbow: [0.8, -1, -0.3], grip: 0.8 }),
    },
    to: { ...both('hand', { at: [0.035, 1.23, 0.52], fingers: [-0.2, 0.1, 1] }) },
  }),
  'dead-bug': lift({
    eachSide: true, seconds: 5, view: 45, focus: [0.42, 1.8], shift: [0, -0.1],
    from: {
      root: { at: [0, 0.11, 0], turn: [-90, 0, 0] }, head: [4, 0, 0],
      ...both('foot', { at: [0.08, 0.54, 0.41], knee: [0, 1, -0.3], toes: [0, 1, 0.1], sole: [0, -0.1, 1] }),
      ...both('hand', { at: [0.17, 0.67, -0.45], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [1, 0, 0.4], grip: -0.3 }),
    },
    to: { footL: { at: [0.08, 0.2, 0.83] }, handR: { at: [-0.17, 0.2, -1.0], fingers: [0, 0.1, -1], palm: [0, 1, 0], elbow: [-1, 0.3, 0] } },
  }),
  'plancha-frontal': hold({
    view: 70, focus: [0.36, 1.85], shift: [0, -0.05],
    from: {
      root: { at: [0, 0.265, -0.05], turn: [82, 0, 0] }, neck: [-6, 0, 0],
      ...both('foot', { at: [0.08, 0.135, -0.84], knee: [0, -1, 0.1], toes: [0.02, -1, 0.25], sole: [0, -0.25, -1] }),
      ...both('hand', { at: [0.15, 0.045, 0.75], fingers: [0, 0, 1], palm: [0, -1, 0], elbow: [0.2, -1, -0.2], grip: 0.6 }),
    },
    to: { root: { at: [0, 0.255, 0], turn: [82, 0, 0] } },
  }),
  'abdominales': lift({
    view: 45, focus: [0.36, 1.6], shift: [0, -0.1],
    from: {
      root: { at: [0, 0.11, 0], turn: [-90, 0, 0] }, lumbar: [0, 0, 0], chest: [0, 0, 0], neck: [4, 0, 0], head: [6, 0, 0],
      ...both('foot', { at: [0.11, FLOOR_FOOT, 0.42], knee: [0.05, 1, 0.3], toes: [0.04, 0, 0.12] }),
      ...both('hand', { at: [0.075, 1.6, -0.075], fingers: [-1, 0.3, -0.3], palm: [-0.3, 0, 1], elbow: [1, 0, 0.3], on: 'head', grip: -0.2 }),
    },
    to: { lumbar: [10, 0, 0], chest: [22, 0, 0], neck: [12, 0, 0], head: [8, 0, 0] },
  }),
  'prensa-piernas': lift({
    seconds: 5, view: 65, focus: [0.68, 1.95], shift: [0, 0.15],
    props: [
      { box: [0.55, 0.5, 0.05], at: [0, 0.8, 0.4], to: [0, 1.03, 0.62], turn: -45 },
      { rope: 0.016, disc: 0.17, ends: [['footL', [0.45, -0.12, 0.05]], ['footR', [-0.45, -0.12, 0.05]]] },
      ...[0.33, -0.33].flatMap(x => [beam([x, 0.155, -0.265], [x, 1.285, 0.865]), beam([x, 0.03, 0.85], [x, 1.27, 0.85]), beam([x, 0.03, -0.5], [x, 0.03, 0.95]), beam([x, 0.03, -0.265], [x, 0.155, -0.265])]),
      beam([-0.33, 1.27, 0.85], [0.33, 1.27, 0.85]), beam([-0.33, 0.03, 0.95], [0.33, 0.03, 0.95]), beam([-0.33, 0.03, -0.5], [0.33, 0.03, -0.5]),
      { pad: true, box: [0.34, 0.78, 0.07], at: [0, 0.47, -0.335], turn: -50 }, { pad: true, box: [0.34, 0.07, 0.32], at: [0, 0.27, 0.05] }, beam([-0.33, 0.2, 0], [0.33, 0.2, 0]), beam([0, 0.03, -0.5], [0, 0.42, -0.42]),
      ...HANDLES,
    ],
    from: {
      root: { at: [0, 0.4, 0], turn: [-50, 0, 0] }, head: [10, 0, 0],
      ...both('foot', { at: [0.13, 0.7, 0.36], knee: [0.3, 0.7, -0.7], toes: [0.05, 0.7, -0.7], sole: [0, 0.7, 0.7] }),
      ...both('hand', { at: [0.26, 0.33, 0.02], fingers: [0, -0.5, 0.8], palm: [-1, 0, 0], elbow: [0.5, 0, -1], grip: 1 }),
    },
    to: { ...both('foot', { at: [0.13, 0.93, 0.58] }) },
  }),
};
