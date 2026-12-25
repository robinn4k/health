// Lo que comparten todas las posturas de rig.js. Aquí no hace falta Three.js.

export const FLOOR_FOOT = 0.075; // altura del tobillo con el pie en el suelo

// Por dónde pasa lo que se agarra, con el cuerpo de pie.
export const GRIP = { handL: [0.256, 0.812, 0.086], handR: [-0.256, 0.812, 0.086] };

// Los dos lados iguales, en espejo.
const flip = ([x, y, z]) => [-x, y, z];
export const both = (part, spec) => ({
  [`${part}L`]: spec,
  [`${part}R`]: Object.fromEntries(Object.entries(spec).map(([key, v]) => [key, Array.isArray(v) ? flip(v) : typeof v === 'string' ? v.replace(/L$/, 'R') : v])),
});

// Mezcla de dos posturas: los números, uno a uno; lo demás, de la primera.
export function mixPose(a, b, t) {
  if (typeof a === 'number') return a + ((b ?? a) - a) * t;
  if (Array.isArray(a)) return a.map((v, i) => mixPose(v, b?.[i], t));
  if (a && typeof a === 'object') return Object.fromEntries(Object.keys(a).map(key => [key, mixPose(a[key], b?.[key], t)]));
  return a;
}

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

// Cuánto ha avanzado (0 a 1) en cada momento (0 a 1). Un estiramiento va, se queda
// y vuelve; un ejercicio (`isLift`) sube, casi no para y baja más despacio.
export const getProgress = (t, isLift = false) => (
  isLift ? ease(t / 0.35) - ease((t - 0.45) / 0.47) : ease(t / 0.35) - ease((t - 0.75) / 0.25)
);
export const STILL = 0.4; // en pausa desde el principio, se ve la postura final

function ease(x) {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
}
