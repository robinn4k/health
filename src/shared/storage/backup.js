// Copia de los datos en un archivo JSON. Funciones puras: crear y validar.
import { migrateNotes, migrateWorkoutLog } from './migrations.js';
import { isRoutine } from './routineFormat.js';

const APP = 'plan-fitness';
const FORMAT = 1;

const isObject = (value) => typeof value === 'object' && value !== null && !Array.isArray(value);
const isText = (value) => value === undefined || typeof value === 'string' || typeof value === 'number';

const isSet = (set) => isObject(set)
  && isText(set.kg)
  && isText(set.reps)
  && (set.done === undefined || typeof set.done === 'boolean')
  && (set.drops === undefined || (Array.isArray(set.drops) && set.drops.every(d => typeof d === 'string')));

const isSession = (session) => isObject(session) && (
  session.exercises === undefined
  || (isObject(session.exercises)
    && Object.values(session.exercises).every(sets => Array.isArray(sets) && sets.every(isSet)))
);

export function createBackup({ log, notes, daily, settings, routine }, now) {
  return JSON.stringify({
    app: APP, format: FORMAT, exportedAt: now.toISOString(), data: { log, notes, daily, settings, routine },
  }, null, 2);
}

export function countData({ log, notes }) {
  return { sessions: Object.keys(log).length, notes: Object.keys(notes).length };
}

// Devuelve { data, exportedAt } o { error } con un texto para enseñar.
export function parseBackup(text) {
  let file;
  try {
    file = JSON.parse(text);
  } catch {
    return { error: 'El archivo no se puede leer: no es un JSON válido.' };
  }
  if (!isObject(file) || file.app !== APP || !isObject(file.data)) {
    return { error: 'Este archivo no es una copia de Plan Fitness.' };
  }
  if (file.format !== FORMAT) {
    return { error: 'La copia es de otra versión de la app y no se puede importar.' };
  }
  const { log, notes, daily, settings, routine } = file.data;
  if (!isObject(log) || !Object.values(log).every(isSession)) {
    return { error: 'La copia está dañada: hay entrenos con un formato incorrecto.' };
  }
  if (!isObject(notes) || !Object.values(notes).every(note => typeof note === 'string')) {
    return { error: 'La copia está dañada: hay notas con un formato incorrecto.' };
  }
  if (routine !== undefined && routine !== null && !isRoutine(routine)) {
    return { error: 'La copia está dañada: la rutina tiene un formato incorrecto.' };
  }
  return {
    exportedAt: typeof file.exportedAt === 'string' ? file.exportedAt : null,
    data: {
      log: migrateWorkoutLog(log),
      notes: migrateNotes(notes),
      daily: isObject(daily) ? daily : null,
      settings: isObject(settings) ? settings : null,
      ...(routine !== undefined && { routine }),
    },
  };
}
