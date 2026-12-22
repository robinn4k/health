// Único módulo que lee y escribe en localStorage.
import { BACKUP_KEYS, DATA_VERSION, KEYS, loadNotes, loadWorkoutLog } from './migrations';

// Se accede en cada llamada porque Safari puede lanzar un error solo con leer
// `localStorage` si está bloqueado, y la app debe abrir igualmente.
const store = {
  getItem: (key) => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value),
};

function read(key) {
  try {
    return JSON.parse(store.getItem(key));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {}
}

// Avisos: `local` cuando la app guarda entrenos o notas; `replaced` cuando la
// nube los sustituye y la pantalla debe volver a leerlos.
function createSignal() {
  const listeners = new Set();
  return {
    emit: () => listeners.forEach(fn => fn()),
    subscribe: (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
  };
}
const local = createSignal();
const replaced = createSignal();

export function getToday() {
  return new Date().toDateString();
}

export const storage = {
  // Estado del día: solo vale si se guardó hoy.
  loadDaily() {
    const daily = read(KEYS.daily);
    return daily?.date === getToday() ? daily : null;
  },
  saveDaily: (daily) => write(KEYS.daily, { ...daily, date: getToday() }),

  loadWorkoutLog: () => loadWorkoutLog(store),
  saveWorkoutLog: (log) => {
    write(KEYS.workoutLog, log);
    write(KEYS.version, DATA_VERSION);
    local.emit();
  },

  loadNotes: () => loadNotes(store),
  saveNotes: (notes) => {
    write(KEYS.notes, notes);
    local.emit();
  },

  loadTab: () => read(KEYS.tab),
  saveTab: (tab) => write(KEYS.tab, tab),

  // Lo que se guarda en la nube. El estado del día se queda en el móvil.
  loadSyncable: () => ({ log: loadWorkoutLog(store), notes: loadNotes(store) }),
  replaceSyncable({ log, notes }) {
    write(KEYS.workoutLog, log);
    write(KEYS.notes, notes);
    replaced.emit();
  },
  backupBeforeCloud() {
    if (read(BACKUP_KEYS.beforeCloud) === null) write(BACKUP_KEYS.beforeCloud, this.loadSyncable());
  },
  loadSync: () => read(KEYS.sync),
  saveSync: (sync) => write(KEYS.sync, sync),

  onLocalChange: local.subscribe,
  onReplaced: replaced.subscribe,
};
