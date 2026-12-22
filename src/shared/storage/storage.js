// Único módulo que lee y escribe en localStorage.
import { DATA_VERSION, KEYS, loadNotes, loadWorkoutLog } from './migrations';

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
  },

  loadNotes: () => loadNotes(store),
  saveNotes: (notes) => write(KEYS.notes, notes),

  loadTab: () => read(KEYS.tab),
  saveTab: (tab) => write(KEYS.tab, tab),
};
