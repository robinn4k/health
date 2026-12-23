// Funciones puras: cuántas series recibe cada músculo.
import { formatNumber, parseLogKey } from '../workout/workoutLog.js';
import { MUSCLES } from './data/muscles.js';
import { getExercise } from './exercises.js';

export const RECENT_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

export const formatSets = (sets) => `${formatNumber(sets)} ${sets === 1 ? 'serie' : 'series'}`;

// { [id de ejercicio]: series } → músculos de menos a más trabajado:
// { id, name, sets, exercises: [{ id, sets, isPrimary }] }
// Una serie con bajadas de peso es una sola serie.
export function getMuscleLoad(setsByExercise) {
  const load = Object.fromEntries(
    Object.entries(MUSCLES).map(([id, name]) => [id, { id, name, sets: 0, exercises: [] }])
  );
  const add = (muscle, id, sets, isPrimary) => {
    load[muscle].sets += sets;
    load[muscle].exercises.push({ id, sets, isPrimary });
  };

  for (const [id, sets] of Object.entries(setsByExercise)) {
    const exercise = getExercise(id);
    if (!sets || !exercise) continue;
    const { primary, secondary } = exercise;
    primary.forEach(muscle => add(muscle, id, sets, true));
    secondary.forEach(muscle => add(muscle, id, sets / 2, false));
  }
  return Object.values(load).sort((a, b) => a.sets - b.sets);
}

// Series de una semana según la rutina. weekly: { push: 2, pull: 2, pierna: 1 }
export function countRoutineSets(days, weekly) {
  const counts = {};
  for (const day of days) {
    for (const { id, sets } of day.exercises) counts[id] = (counts[id] ?? 0) + sets * (weekly[day.id] ?? 0);
  }
  return counts;
}

// Series marcadas como hechas hoy y en los 6 días anteriores.
export function countRecentSets(log, today) {
  const end = parseLogKey(`${today}_x`).time;
  const counts = {};
  for (const [key, session] of Object.entries(log)) {
    const time = parseLogKey(key)?.time;
    if (time === undefined || time > end || time <= end - RECENT_DAYS * DAY) continue;
    for (const [id, sets] of Object.entries(session?.exercises ?? {})) {
      const done = Array.isArray(sets) ? sets.filter(s => s?.done === true).length : 0;
      if (done > 0) counts[id] = (counts[id] ?? 0) + done;
    }
  }
  return counts;
}
