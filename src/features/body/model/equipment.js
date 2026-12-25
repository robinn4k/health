// Material y posturas de partida que comparten los ejercicios en 3D.
import { both, FLOOR_FOOT, GRIP } from './poses.js';

const BAR = 0.012;
const CABLE = 0.004;
export const HANDS = [['handL', GRIP.handL], ['handR', GRIP.handR]];

// Un ejercicio que sube y baja, y uno en el que se aguanta.
export const lift = (move) => ({ isLift: true, seconds: 4, ...move });
export const hold = (move) => ({ isHold: true, seconds: 8, ...move });

// Una mancuerna en cada mano, cruzada en la palma.
export const DUMBBELLS = HANDS.map(([on, point]) => ({ dumbbell: 0.17, on, point, axis: [1, 0, 0] }));
// Un asa en cada mano.
export const HANDLES = HANDS.map(([hand, [x, y, z]]) => ({ rope: BAR, ends: [[hand, [x - 0.07, y, z]], [hand, [x + 0.07, y, z]]] }));
export const bar = (extra, disc) => ({ rope: BAR, extra, disc, ends: HANDS });
export const cable = (from, end = HANDS) => ({ rope: CABLE, ends: [[null, from], end] });
// Brazo de una máquina, de un punto fijo a cada mano.
export const levers = ([x, y, z]) => HANDS.map(([hand, point]) => ({ rope: 0.018, ends: [[null, [hand === 'handL' ? x : -x, y, z]], [hand, point]] }));
export const pair = (box, [x, y, z], turn) => [x, -x].map(side => ({ box, at: [side, y, z], turn }));

export const STANDING = both('foot', { at: [0.11, FLOOR_FOOT, -0.01], toes: [0.06, 0, 0.12] });

// Sentado, con la pelvis en [0, 0.57, 0].
export const SEAT = [{ pad: true, box: [0.36, 0.07, 0.36], at: [0, 0.445, 0] }, { box: [0.1, 0.41, 0.1], at: [0, 0.205, 0] }];
export const SEAT_BACK = { pad: true, box: [0.3, 0.75, 0.07], at: [0, 0.94, -0.215], turn: -8 };
export const SEATED = { root: { at: [0, 0.57, 0], turn: [-8, 0, 0] }, ...both('foot', { at: [0.17, FLOOR_FOOT, 0.4], toes: [0.06, 0, 0.12] }) };
