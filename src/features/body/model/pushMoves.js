// Push: pecho, hombro y tríceps. Cómo se escribe cada uno, en exerciseMoves.js.
import {
  bar, beam, cable, DUMBBELLS, HANDLES, HANDS, legs, levers, lift, pulley, SEAT, SEAT_BACK, SEATED, shaft, STANDING, tower,
} from './equipment.js';
import { both, FLOOR_FOOT, GRIP } from './poses.js';

export const PUSH_MOVES = {
  'press-inclinado-mancuernas': lift({
    view: 50, focus: [0.75, 1.85], shift: [0, -0.02],
    props: [
      ...DUMBBELLS, { pad: true, box: [0.28, 0.85, 0.07], at: [0, 0.605, -0.36], turn: -60 }, { pad: true, box: [0.3, 0.07, 0.34], at: [0, 0.43, 0.12] },
      ...legs([0.4, 0.14], [0.6, -0.42]),
    ],
    from: {
      root: { at: [0, 0.57, 0], turn: [-60, 0, 0] },
      ...both('foot', { at: [0.2, FLOOR_FOOT, 0.48], knee: [0.3, 1, 0.6], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.37, 1.02, -0.25], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [0.8, -1, 0.3], grip: 1 }),
    },
    to: { ...both('hand', { at: [0.17, 1.35, -0.34], elbow: [1, -0.2, 0.5] }) },
  }),
  'press-plano-mancuernas': lift({
    view: 50, focus: [0.62, 1.6], shift: [0, -0.15],
    props: [...DUMBBELLS, { pad: true, box: [0.28, 0.07, 1.05], at: [0, 0.415, -0.38] }, ...legs([0.38, 0], [0.38, -0.76]), beam([0, 0.36, 0], [0, 0.36, -0.76])],
    from: {
      root: { at: [0, 0.55, 0], turn: [-90, 0, 0] },
      ...both('foot', { at: [0.22, FLOOR_FOOT, 0.38], knee: [0.3, 1, 0.6], toes: [0.05, 0, 0.12] }),
      ...both('hand', { at: [0.37, 0.8, -0.3], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [0.8, -1, 0.5], grip: 1 }),
    },
    to: { ...both('hand', { at: [0.17, 1.09, -0.41], elbow: [1, -0.2, 0.7] }) },
  }),
  'press-hombro-mancuernas': lift({
    view: 35, focus: [0.87, 1.95],
    props: [...DUMBBELLS, ...SEAT, ...SEAT_BACK],
    from: { ...SEATED, ...both('hand', { at: [0.35, 1.2, -0.02], fingers: [0, 1, 0], palm: [0, 0, 1], elbow: [0.6, -1, 0.1], grip: 1 }) },
    to: { ...both('hand', { at: [0.2, 1.6, -0.05], elbow: [1, -0.3, 0.2] }) },
  }),
  'press-arnold-mancuernas': lift({
    seconds: 5, view: 35, focus: [0.87, 1.95],
    props: [...DUMBBELLS, ...SEAT, ...SEAT_BACK],
    from: { ...SEATED, ...both('hand', { at: [0.15, 1.16, 0.17], fingers: [0, 1, 0], palm: [0, 0, -1], elbow: [0.1, -1, 0.3], grip: 1 }) },
    mid: { ...both('hand', { at: [0.3, 1.35, 0.06], palm: [-1, 0, 0], elbow: [0.8, -1, 0.2] }) },
    to: { ...both('hand', { at: [0.2, 1.6, -0.05], palm: [0, 0, 1], elbow: [1, -0.3, 0.2] }) },
  }),
  'elevacion-escapular': lift({
    view: 25, focus: [0.92, 2.05],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.92, -0.06], turn: [13, 0, 0] }, neck: [-6, 0, 0], ...STANDING,
      ...both('hand', { at: [0.25, 0.83, 0.09], fingers: [0.05, -1, 0.1], palm: [-1, 0, 0], elbow: [0.3, 0, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.51, 0.99, 0.3], fingers: [0.55, -0.7, 0.4], palm: [-0.7, -0.75, 0], elbow: [0.4, 0.3, -1] }) },
    to: { ...both('hand', { at: [0.62, 1.35, 0.37], fingers: [0.8, 0, 0.6], palm: [-0.2, -1, 0.1], elbow: [0.5, 0.2, -0.8] }) },
  }),
  'elevacion-frontal': lift({
    view: 50, focus: [0.92, 2.05], shift: [0, 0.1],
    props: DUMBBELLS,
    from: {
      root: { at: [0, 0.925, -0.02], turn: [1, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.2, 0.84, 0.16], fingers: [0, -1, 0.1], palm: [0, -0.1, -1], elbow: [0.6, 0, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.195, 1.0, 0.44], fingers: [0, -0.7, 0.7], palm: [0, -0.7, -0.7], elbow: [0.8, -0.2, -0.6] }) },
    to: { ...both('hand', { at: [0.19, 1.37, 0.56], fingers: [0, 0, 1], palm: [0, -1, 0], elbow: [1, -0.4, 0] }) },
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
  butterfly: lift({
    view: 30, focus: [0.87, 1.95],
    props: [...HANDLES, ...levers([0.165, 1.66, -0.04]), ...SEAT, ...SEAT_BACK, ...tower({ at: [0, -0.42], height: 1.78, rise: 0.35 }), ...[0.165, -0.165].map(x => beam([x, 1.75, -0.42], [x, 1.75, -0.04])), beam([-0.165, 1.75, -0.04], [0.165, 1.75, -0.04]),
      ...[0.165, -0.165].map(x => ({ wheel: 0.045, width: 0.06, at: [x, 1.69, -0.04], axis: [0, 1, 0] }))],
    from: { ...SEATED, ...both('hand', { at: [0.66, 0.97, 0.06], fingers: [1, 0, 0.2], palm: [-0.2, 0, 1], elbow: [0, -0.5, -1], grip: 1 }) },
    mid: { ...both('hand', { at: [0.47, 0.97, 0.38], fingers: [0.6, 0, 0.8], palm: [-0.8, 0, 0.6], elbow: [0.6, -0.5, -0.6] }) },
    to: { ...both('hand', { at: [0.06, 0.98, 0.46], fingers: [-0.3, 0, 1], palm: [-1, 0, -0.3], elbow: [1, -0.6, 0] }) },
  }),
  'fondos-maquina': lift({
    view: 40, focus: [0.75, 1.75],
    props: [...HANDLES, ...levers([0.3, 0.65, -0.5]), ...SEAT, ...SEAT_BACK, ...shaft([0.3, 0.65, -0.5]), ...tower({ at: [0, -0.56], height: 1.35, rise: 0.25 })],
    from: { ...SEATED, ...both('hand', { at: [0.3, 0.8, 0.1], fingers: [0, -1, 0.1], palm: [-1, 0, 0], elbow: [0.35, 0, -1], grip: 1 }) },
    to: { ...both('hand', { at: [0.3, 0.52, 0.09] }) },
  }),
  'fondos-paralelas': lift({
    view: 55, focus: [1.02, 2.15],
    props: [...[0.29, -0.29].map(x => ({ rope: 0.018, ends: [[null, [x, 1.15, -0.4]], [null, [x, 1.15, 0.4]]] })), ...[0.29, -0.29].flatMap(x => [
      beam([x, 0.03, -0.36], [x, 1.12, -0.36]), beam([x, 0.03, 0.36], [x, 1.12, 0.36]), beam([x, 0.03, -0.5], [x, 0.03, 0.5]),
      { rope: 0.024, grip: true, ends: [[null, [x, 1.15, -0.13]], [null, [x, 1.15, 0.17]]] },
    ]), beam([-0.29, 0.03, -0.5], [0.29, 0.03, -0.5])],
    from: {
      root: { at: [0, 1.255, -0.06], turn: [10, 0, 0] },
      ...both('foot', { at: [0.07, 0.66, -0.36], knee: [0.05, -1, 0.6], toes: [0, -1, -0.3], sole: [0, 0.3, -1] }),
      ...both('hand', { at: [0.3, 1.175, 0], fingers: [0.6, -0.7, 0.1], palm: [-0.7, -0.6, 0], elbow: [0.4, 0, -1], grip: 0.8 }),
    },
    to: { root: { at: [0, 1.03, -0.14], turn: [30, 0, 0] }, neck: [-10, 0, 0], ...both('foot', { at: [0.07, 0.46, -0.5] }) },
  }),
  'extension-triceps-polea': lift({
    view: 60, focus: [1.1, 2.5], shift: [0, 0.2],
    props: [bar(0.05), ...pulley({ at: [0, 0.78], yaw: 180, exit: [0, 2.08, 0.42] })],
    from: {
      root: { at: [0, 0.925, -0.04], turn: [8, 0, 0] }, ...STANDING,
      ...both('hand', { at: [0.075, 1.22, 0.31], fingers: [-0.3, 0.45, 0.9], palm: [0, -0.9, 0.45], elbow: [0.5, -0.6, -1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.085, 0.99, 0.3], fingers: [-0.2, -0.35, 0.9], palm: [0, -0.9, -0.35], elbow: [0.4, 0, -1] }) },
    to: { ...both('hand', { at: [0.11, 0.84, 0.19], fingers: [-0.15, -0.9, 0.4], palm: [0, -0.4, -0.9], elbow: [0.3, 0, -1] }) },
  }),
  'extension-triceps-una-mano': lift({
    side: 'L', eachSide: true, view: 60, focus: [1.1, 2.5], shift: [0, 0.2],
    props: [{ rope: 0.017, grip: true, ends: [['handL', [GRIP.handL[0] - 0.07, ...GRIP.handL.slice(1)]], ['handL', [GRIP.handL[0] + 0.07, ...GRIP.handL.slice(1)]]] },
      ...pulley({ at: [0.2, 0.78], yaw: 180, exit: [0.2, 2.08, 0.42], end: ['handL', GRIP.handL] })],
    from: {
      root: { at: [0, 0.925, -0.04], turn: [8, 0, 0] }, ...STANDING,
      handL: { at: [0.2, 1.22, 0.31], fingers: [0, 0.45, 0.9], palm: [-0.4, -0.9, 0.45], elbow: [0.2, -0.6, -1], grip: 1 },
    },
    mid: { handL: { at: [0.205, 0.99, 0.31], fingers: [0, -0.35, 0.9], palm: [-0.4, -0.9, -0.35], elbow: [0.2, 0, -1] } },
    to: { handL: { at: [0.22, 0.83, 0.17], fingers: [0, -0.9, 0.35], palm: [-0.4, -0.35, -0.9], elbow: [0.2, 0, -1] } },
  }),
  'extension-triceps-cabeza': lift({
    view: 75, focus: [1.05, 2.4], shift: [0, -0.2],
    props: [...HANDLES, ...pulley({ at: [0, -0.85], yaw: 0, exit: [0, 1.95, -0.72], end: HANDS[0] }), cable([0, 1.95, -0.72], HANDS[1])],
    from: {
      root: { at: [0, 0.89, 0.02], turn: [12, 0, 0] }, neck: [-4, 0, 0],
      footL: { at: [0.11, FLOOR_FOOT, 0.2] }, footR: { at: [-0.11, FLOOR_FOOT, -0.22] },
      ...both('hand', { at: [0.07, 1.57, -0.06], fingers: [0, -0.5, -1], palm: [-1, 0, 0], elbow: [0.4, 0.6, 1], grip: 1 }),
    },
    mid: { ...both('hand', { at: [0.1, 1.86, 0], fingers: [0, 0.7, -0.7] }) },
    to: { ...both('hand', { at: [0.12, 1.95, 0.23], fingers: [0, 1, 0.2], elbow: [0.5, 0, 1] }) },
  }),
};
