// Movimientos de la mandíbula. Medidas en metros, las del modelo.

export const MAX_ANGLE = 18; // grados, boca abierta
const RESTING = 2.5; // dientes separados unos milímetros
const HINGE = { y: 1.578, z: 0.016 }; // eje de la articulación
const SLIDE = 0.004; // al abrir del todo, la mandíbula avanza

const smooth = (from, to, x) => {
  const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};

// Cuánto sigue a la mandíbula cada punto: el hueso, entero; el músculo, según lo
// cerca que esté de donde se agarra a ella.
const FOLLOW = {
  mandibula: () => 1,
  'dientes-abajo': () => 1,
  masetero: (y) => smooth(1.576, 1.53, y),
  temporal: (y) => smooth(1.6, 1.555, y),
};

// Dónde está un punto con la boca abierta del todo.
export function openPoint(part, [x, y, z]) {
  const follow = FOLLOW[part]?.(y) ?? 0;
  const angle = follow * MAX_ANGLE * Math.PI / 180;
  const dy = y - HINGE.y;
  const dz = z - HINGE.z;
  return [
    x,
    HINGE.y + dy * Math.cos(angle) - dz * Math.sin(angle),
    HINGE.z + dy * Math.sin(angle) + dz * Math.cos(angle) + SLIDE * follow,
  ];
}

const wave = (t) => (1 - Math.cos(t * 2 * Math.PI)) / 2;

// at(t), con t de 0 a 1: { angle, tension (0 a 1) }. `touch`: dónde van los dedos.
export const JAW_MOVES = {
  soltar: {
    label: 'Soltar', seconds: 7, still: 0.5,
    text: 'Rojo fuerte: apretada. Al soltar, los dientes se separan y el músculo descansa.',
    at: (t) => ({ angle: RESTING * smooth(0.15, 0.4, t) * (1 - smooth(0.85, 1, t)), tension: 1 - smooth(0.15, 0.4, t) + smooth(0.85, 1, t) }),
  },
  mejilla: {
    label: 'Mejilla', seconds: 3, still: 0, touch: { part: 'masetero', y: 1.541, z: 0.046 },
    text: 'Círculos suaves sobre el músculo de la mejilla, con los dientes separados.',
    at: () => ({ angle: RESTING, tension: 0.4 }),
  },
  sien: {
    label: 'Sien', seconds: 3, still: 0, touch: { part: 'temporal', y: 1.62, z: 0.036 },
    text: 'Los mismos círculos en la sien, donde notas moverse el músculo al apretar.',
    at: () => ({ angle: RESTING, tension: 0.4 }),
  },
  abrir: {
    label: 'Abrir', seconds: 6, still: 0.5,
    text: 'Con la lengua en el paladar, baja la mandíbula recta y despacio. Solo hasta donde no duela.',
    at: (t) => ({ angle: RESTING + (15 - RESTING) * wave(t), tension: 0.3 }),
  },
};
