// Migración del historial y las notas: del número de ejercicio (n) a un id fijo.
//
// Formato antiguo: log["Tue Dec 22 2026_push"].exercises[3]  · notas["ex_push_3"]
// Formato nuevo:   log["Tue Dec 22 2026_push"].exercises["press-inclinado-mancuernas"]
//                  notas["ex_press-inclinado-mancuernas"]

export const WORKOUT_LOG_KEY = 'workout_log';
export const NOTES_KEY = 'plan_fitness_notes';
export const WORKOUT_LOG_BACKUP_KEY = 'workout_log_backup_v1';
export const NOTES_BACKUP_KEY = 'plan_fitness_notes_backup_v1';

// CONGELADO: es la numeración que había al migrar. No se toca aunque cambie la
// rutina, porque traduce datos que ya están guardados en el móvil.
export const LEGACY_EXERCISE_IDS = {
  push: {
    1: 'press-banca-plano',
    2: 'press-pecho-maquina',
    3: 'press-inclinado-mancuernas',
    4: 'butterfly',
    5: 'press-hombro-maquina',
    6: 'press-arnold-mancuernas',
    7: 'elevacion-lateral',
    8: 'fondos-paralelas',
    9: 'extension-triceps-polea',
    10: 'prensa-piernas',
    11: 'gemelos-de-pie',
    12: 'abdominales',
  },
  pull: {
    1: 'dominadas',
    2: 'remo-barra',
    3: 'remo-mancuernas',
    4: 'remo-polea-baja',
    5: 'curl-biceps-barra',
    6: 'curl-mancuernas-alterno',
    7: 'colgado-pasivo',
    8: 'colgado-activo',
    9: 'farmer-walk',
    10: 'dominadas-lentas',
    11: 'superset-muneca',
  },
};

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);

// Renombra claves conservando el orden. Si no conoce una clave, o el destino ya
// existe, la deja como está: nunca descarta ni sobrescribe datos.
// Devuelve el mismo objeto si no hay nada que cambiar.
function renameKeys(obj, toNewKey) {
  let changed = false;
  const next = {};
  for (const [key, value] of Object.entries(obj)) {
    const newKey = toNewKey(key);
    if (newKey && !Object.hasOwn(obj, newKey)) {
      next[newKey] = value;
      changed = true;
    } else {
      next[key] = value;
    }
  }
  return changed ? next : obj;
}

export function migrateWorkoutLog(log) {
  let changed = false;
  const next = {};
  for (const [key, entry] of Object.entries(log)) {
    next[key] = entry;
    // Las entradas sin "_push"/"_pull" mezclaban ambos días: no se sabe a qué
    // ejercicio pertenecen, así que se conservan intactas y no se usan.
    const day = key.split('_')[1];
    const ids = Object.hasOwn(LEGACY_EXERCISE_IDS, day ?? '') ? LEGACY_EXERCISE_IDS[day] : null;
    if (!ids || !isObject(entry) || !isObject(entry.exercises)) continue;
    const exercises = renameKeys(entry.exercises, (n) => (Object.hasOwn(ids, n) ? ids[n] : null));
    if (exercises !== entry.exercises) {
      next[key] = { ...entry, exercises };
      changed = true;
    }
  }
  return changed ? next : log;
}

export function migrateNotes(notes) {
  return renameKeys(notes, (key) => {
    const match = /^ex_(push|pull)_(\d+)$/.exec(key);
    const id = match && LEGACY_EXERCISE_IDS[match[1]][match[2]];
    return id ? `ex_${id}` : null;
  });
}

// Carga una clave de storage y la migra. Antes de escribir nada guarda una copia
// del texto original. Si la copia falla (almacenamiento lleno) no escribe, y la
// app sigue con los datos ya traducidos: la traducción no descarta nada.
function loadMigrated(storage, key, backupKey, migrate) {
  let raw = null;
  try {
    raw = storage.getItem(key);
    if (!raw) return {};
    const data = JSON.parse(raw);
    if (!isObject(data)) throw new Error('formato no válido');
    const migrated = migrate(data);
    if (migrated !== data) {
      try {
        // La primera copia es la buena: no se pisa nunca.
        if (storage.getItem(backupKey) === null) storage.setItem(backupKey, raw);
        storage.setItem(key, JSON.stringify(migrated));
      } catch {}
    }
    return migrated;
  } catch {
    // Datos ilegibles: la app arrancará vacía y los sobrescribirá, así que se
    // aparta el texto original para poder recuperarlo.
    try {
      if (raw) storage.setItem(`${key}_corrupt`, raw);
    } catch {}
    return {};
  }
}

export function loadWorkoutLog(storage) {
  return loadMigrated(storage, WORKOUT_LOG_KEY, WORKOUT_LOG_BACKUP_KEY, migrateWorkoutLog);
}

export function loadNotes(storage) {
  return loadMigrated(storage, NOTES_KEY, NOTES_BACKUP_KEY, migrateNotes);
}
