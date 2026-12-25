// Material y posturas de partida que comparten los ejercicios en 3D.
import { both, FLOOR_FOOT, GRIP } from './poses.js';

const BAR = 0.012;
const CABLE = 0.005;
export const HANDS = [['handL', GRIP.handL], ['handR', GRIP.handR]];

// Un ejercicio que sube y baja, y uno en el que se aguanta.
export const lift = (move) => ({ isLift: true, seconds: 4, ...move });
export const hold = (move) => ({ isHold: true, seconds: 8, ...move });

// Una mancuerna en cada mano, cruzada en la palma.
export const DUMBBELLS = HANDS.map(([on, point]) => ({ dumbbell: 0.17, on, point, axis: [1, 0, 0] }));
// Un asa de goma en cada mano.
export const HANDLES = HANDS.map(([hand, [x, y, z]]) => ({ rope: 0.017, grip: true, ends: [[hand, [x - 0.07, y, z]], [hand, [x + 0.07, y, z]]] }));
export const bar = (extra, disc) => ({ rope: BAR, extra, disc, ends: HANDS });
export const cable = (from, end = HANDS) => ({ rope: CABLE, ends: [[null, from], end] });
// Brazo de una máquina, de un punto fijo a cada mano.
export const levers = ([x, y, z]) => HANDS.map(([hand, point]) => ({ rope: 0.018, ends: [[null, [hand === 'handL' ? x : -x, y, z]], [hand, point]] }));
export const pair = (box, [x, y, z], turn) => [x, -x].map(side => ({ box, at: [side, y, z], turn }));

// Las piezas de las máquinas. Cada una es una lista de figuras.
const TUBE = 0.055;
export const beam = (a, b, thick = TUBE) => ({ beam: thick, ends: [[null, a], [null, b]] });
const wire = (a, b) => ({ rope: CABLE, ends: [[null, a], [null, ...b]] });
const PULLEY = 0.05;

// Bastidor con torre de placas. at: [x, z] del centro. yaw: hacia dónde mira, en
// grados (0, hacia +z). height: alto. rise: cuánto suben las placas.
export function tower({ at: [x, z], yaw = 0, height = 2.15, rise = 0.4 }) {
  const [sin, cos] = [Math.sin(yaw * Math.PI / 180), Math.cos(yaw * Math.PI / 180)].map(Math.round);
  // De coordenadas de la torre (lado, alto, frente) a las de la escena.
  const p = (side, y, front) => [x + side * cos + front * sin, y, z - side * sin + front * cos];
  const top = height - TUBE / 2;
  const tall = Math.min(0.75, height * 0.42);
  return [
    ...[0.19, -0.19].flatMap(side => [beam(p(side, 0.03, 0), p(side, top, 0)), beam(p(side, 0.03, -0.2), p(side, 0.03, 0.2))]),
    beam(p(-0.19, top, 0), p(0.19, top, 0)), beam(p(-0.19, 0.03, 0), p(0.19, 0.03, 0)),
    ...[0.09, -0.09].map(side => ({ rope: 0.009, ends: [[null, p(side, 0.05, 0)], [null, p(side, top, 0)]] })),
    { stack: tall, at: p(0, 0.07, 0), yaw, rise },
    { wheel: PULLEY, at: p(0, top - 0.08, PULLEY), axis: p(1, 0, 0).map((v, i) => v - p(0, 0, 0)[i]) },
    wire(p(0, top - 0.08, 0), [p(0, 0.07 + tall, 0), p(0, 0.07 + tall + rise, 0)]),
  ];
}

// Una torre con polea. exit: de dónde sale el cable; tiene que quedar delante de la
// torre. end: a dónde va (las manos, si no se dice).
export function pulley({ at: [x, z], yaw, exit, end, height = 2.25, rise }) {
  const front = [Math.round(Math.sin(yaw * Math.PI / 180)), Math.round(Math.cos(yaw * Math.PI / 180))];
  const [ex, ey, ez] = exit;
  const top = height - TUBE / 2;
  const isHigh = ey > height / 2;
  // La polea, detrás de la salida del cable y al alto que toque.
  const hub = [ex - front[0] * PULLEY, ey, ez - front[1] * PULLEY];
  const axis = [front[1], 0, -front[0]];
  const y = isHigh ? ey + PULLEY + 0.07 : ey;
  const isTop = isHigh && y > top - 0.12;
  return [
    ...tower({ at: [x, z], yaw, height, rise }),
    cable(exit, end),
    { wheel: PULLEY, at: hub, axis },
    // El brazo que la sujeta y el cable que vuelve a la torre.
    isTop ? beam([x, top, z], [hub[0], top, hub[2]]) : beam([x - axis[0] * 0.19, ey, z - axis[2] * 0.19], [x + axis[0] * 0.19, ey, z + axis[2] * 0.19]),
    beam([hub[0] + axis[0] * 0.03, ey, hub[2] + axis[2] * 0.03], isTop ? [hub[0] + axis[0] * 0.03, top, hub[2] + axis[2] * 0.03] : [x + axis[0] * 0.03, ey, z + axis[2] * 0.03], 0.018),
    ...(isTop ? [wire([hub[0], ey + PULLEY * 0.9, hub[2]], [[x + front[0] * PULLEY, top - 0.08 + PULLEY * 0.9, z + front[1] * PULLEY]])] : []),
  ];
}

// Eje de los brazos de una máquina, con un tope a cada lado.
export const shaft = ([x, y, z]) => [
  { rope: 0.02, ends: [[null, [-x - 0.03, y, z]], [null, [x + 0.03, y, z]]] },
  ...[x, -x].map(side => ({ wheel: 0.045, width: 0.05, at: [side, y, z], axis: [1, 0, 0] })),
];

// Patas de un banco: dos postes con pie, unidos abajo. front y back: [alto, z].
export const legs = ([frontY, front], [backY, back], width = 0.42) => [
  beam([0, 0.03, front], [0, frontY, front]), beam([0, 0.03, back], [0, backY, back]),
  beam([0, 0.03, front], [0, 0.03, back]),
  ...[front, back].flatMap(z => [
    beam([-width / 2, 0.03, z], [width / 2, 0.03, z]),
    ...[-1, 1].map(side => ({ box: [0.03, 0.06, 0.066], pad: true, at: [side * (width / 2 + 0.03), 0.03, z] })),
  ]),
];

export const STANDING = both('foot', { at: [0.11, FLOOR_FOOT, -0.01], toes: [0.06, 0, 0.12] });

// Sentado, con la pelvis en [0, 0.57, 0].
export const SEAT = [{ pad: true, box: [0.36, 0.07, 0.36], at: [0, 0.445, 0] }, ...legs([0.41, 0.1], [0.41, -0.2], 0.36)];
export const SEAT_BACK = [{ pad: true, box: [0.3, 0.75, 0.07], at: [0, 0.94, -0.215], turn: -8 }, beam([0, 0.41, -0.2], [0, 1.15, -0.304])];
export const SEATED = { root: { at: [0, 0.57, 0], turn: [-8, 0, 0] }, ...both('foot', { at: [0.17, FLOOR_FOOT, 0.4], toes: [0.06, 0, 0.12] }) };
