// Los ejercicios que se ven en 3D: los de la rutina original. Funcionan como los
// estiramientos (stretchMoves.js): `from` es el principio y `to`, el final del
// esfuerzo (en la sentadilla, abajo). Las posturas siguen los pasos y la imagen.
//
// isLift:   sube y baja. isHold: se aguanta.
// side:     qué lado trabaja; si no se dice, los dos.
// eachSide: luego toca el otro lado.
import { LEG_MOVES } from './legMoves.js';
import { PULL_MOVES } from './pullMoves.js';
import { PUSH_MOVES } from './pushMoves.js';

export const EXERCISE_MOVES = { ...PUSH_MOVES, ...PULL_MOVES, ...LEG_MOVES };
