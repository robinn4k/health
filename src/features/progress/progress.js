// Funciones puras: cómo ha ido cada ejercicio y cada entreno.
import { getExercise } from '../body/exercises.js';
import { parseLogKey, sortedLogKeys } from '../workout/workoutLog.js';

// En estos el peso es la ayuda de la máquina: cuanto menos, mejor.
const isAssisted = (id) => /asistid/.test(id) || id === 'curl-nordico-ayuda-polea';

// Las series que cuentan. Las antiguas pueden tener peso sin estar marcadas; hoy,
// una serie sin marcar es solo una que aún no se ha hecho.
function getUsedSets(sets, isToday) {
  if (!Array.isArray(sets)) return [];
  const done = sets.filter(s => s?.done);
  return done.length > 0 || isToday ? done : sets.filter(s => Number(s?.kg) > 0);
}

const getWeights = ({ kg, drops }) => [String(kg ?? ''), ...(drops ?? [])];

// Entrenos con alguna serie, del más reciente al más antiguo:
// [{ key, time, day, exercises: [{ id, sets: [pesos de cada serie] }] }]
export function getSessions(log, today) {
  return sortedLogKeys(log).map(key => ({
    key,
    ...parseLogKey(key),
    exercises: Object.entries(log[key]?.exercises ?? {})
      .map(([id, sets]) => ({ id, sets: getUsedSets(sets, key.startsWith(`${today}_`)).map(getWeights) }))
      .filter(({ sets }) => sets.length > 0),
  })).filter(({ exercises }) => exercises.length > 0);
}

// Un punto por día, del más antiguo al más reciente, con la mejor serie:
// { time, sets, weights, kg }. `kg` es null si no se apuntó peso.
function getHistory(id, sessions) {
  const { equipment } = getExercise(id);
  const direction = isAssisted(id) ? -1 : 1;
  const byTime = new Map();
  for (const { time, exercises } of sessions) {
    const sets = exercises.find(e => e.id === id)?.sets;
    if (sets) byTime.set(time, [...(byTime.get(time) ?? []), ...sets]);
  }
  return [...byTime].sort(([a], [b]) => a - b).map(([time, sets]) => {
    // Un 0 solo es un peso de verdad con el propio cuerpo (sin lastre) o sin ayuda.
    const hasKg = ([kg]) => kg !== '' && (Number(kg) > 0 || equipment === 'corporal' || direction === -1);
    const best = sets.filter(hasKg).sort(([a], [b]) => (b - a) * direction)[0];
    return { time, sets: sets.length, weights: best ?? null, kg: best ? Number(best[0]) : null };
  });
}

// { id, name, history, points, best, change, isAssisted } de un ejercicio, o null.
// `points` son los días con peso; `change`, lo que va del primero al último.
export function getProgress(id, sessions) {
  const exercise = getExercise(id);
  const history = exercise ? getHistory(id, sessions) : [];
  if (history.length === 0) return null;
  const points = history.filter(({ kg }) => kg !== null);
  const isLessBetter = isAssisted(id);
  // Con empate, vale la primera vez que se consiguió.
  const best = points.reduce((top, p) => (!top || (isLessBetter ? p.kg < top.kg : p.kg > top.kg) ? p : top), null);
  return {
    id, name: exercise.name, history, points, best, isAssisted: isLessBetter,
    change: points.length > 1 ? Math.round((points.at(-1).kg - points[0].kg) * 100) / 100 : null,
  };
}

// Todos los ejercicios hechos alguna vez, primero los más recientes.
export function getAllProgress(sessions) {
  const ids = new Set(sessions.flatMap(({ exercises }) => exercises.map(e => e.id)));
  return [...ids].map(id => getProgress(id, sessions)).filter(Boolean);
}

// Posición de cada punto en la gráfica, de 0 a 1. `y` va de abajo arriba.
export function getChartPoints(points) {
  const [first, last] = [points[0].time, points.at(-1).time];
  const values = points.map(p => p.kg);
  const [min, max] = [Math.min(...values), Math.max(...values)];
  return {
    min, max,
    dots: points.map(({ time, kg }) => ({
      x: last === first ? 0.5 : (time - first) / (last - first),
      y: max === min ? 0.5 : (kg - min) / (max - min),
    })),
  };
}
