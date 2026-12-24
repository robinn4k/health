// Único módulo que lee y escribe en localStorage.
import { accountKey, BACKUP_KEYS, DATA_VERSION, KEYS, loadNotes, loadWorkoutLog } from './migrations';
import { isRoutine } from './routineFormat';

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
    return true;
  } catch {
    failed.emit();
    return false;
  }
}

// Avisos: `local` cuando la app guarda entrenos, notas o la rutina; `replaced` cuando la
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
const failed = createSignal();

export const THEMES = ['auto', 'light', 'dark'];
export const REST_OPTIONS = [60, 90, 120, 180];
export const WEEKLY_OPTIONS = [0, 1, 2, 3, 4];
const DEFAULT_WEEKLY = { push: 2, pull: 2, pierna: 1 };

function readSettings(saved) {
  return {
    theme: THEMES.includes(saved?.theme) ? saved.theme : 'auto',
    rest: REST_OPTIONS.includes(saved?.rest) ? saved.rest : 90,
    sound: saved?.sound !== false, // aviso al acabar el descanso
    // Veces por semana que se hace cada día de la rutina.
    weekly: Object.fromEntries(Object.entries(DEFAULT_WEEKLY).map(([day, times]) => (
      [day, WEEKLY_OPTIONS.includes(saved?.weekly?.[day]) ? saved.weekly[day] : times]
    ))),
  };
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
  saveDaily: (daily) => write(KEYS.daily, daily),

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

  // null: la rutina original, sin cambios.
  loadRoutine() {
    const routine = read(KEYS.routine);
    return isRoutine(routine) ? routine : null;
  },
  saveRoutine: (routine) => {
    write(KEYS.routine, routine);
    local.emit();
  },

  // La última pestaña se recuerda durante el día; cada día se empieza en «Hoy».
  loadTab() {
    const saved = read(KEYS.tab);
    return saved?.date === getToday() ? saved.id : null;
  },
  saveTab: (id) => write(KEYS.tab, { id, date: getToday() }),

  loadSettings: () => readSettings(read(KEYS.settings)),
  saveSettings: (settings) => write(KEYS.settings, settings),

  loadRest() {
    const rest = read(KEYS.rest);
    return rest?.endsAt > Date.now() && rest.total > 0 ? rest : null;
  },
  saveRest: (rest) => write(KEYS.rest, rest),

  // Lo que se guarda en la nube. El estado del día se queda en el móvil.
  loadSyncable() {
    return { log: loadWorkoutLog(store), notes: loadNotes(store), routine: this.loadRoutine() };
  },
  replaceSyncable({ log, notes, routine }) {
    write(KEYS.workoutLog, log);
    write(KEYS.notes, notes);
    write(KEYS.routine, routine);
    replaced.emit();
  },
  backupBeforeCloud() {
    if (read(BACKUP_KEYS.beforeCloud) === null) write(BACKUP_KEYS.beforeCloud, this.loadSyncable());
  },
  // Entra otra cuenta en este dispositivo: aparta los datos de la anterior y pone
  // los suyos, si los había. Si no caben, no cambia nada y lanza un error.
  switchAccount(uid) {
    const { uid: previous } = read(KEYS.sync);
    const own = read(accountKey(uid)) ?? { data: { log: {}, notes: {}, routine: null }, sync: null };
    if (!write(accountKey(previous), { data: this.loadSyncable(), sync: read(KEYS.sync) })) throw new Error('sin espacio');
    // Primero sin cuenta: si se corta a medias, nada parece borrado por nadie.
    write(KEYS.sync, null);
    write(KEYS.daily, null);
    write(KEYS.rest, null);
    this.replaceSyncable(own.data);
    write(KEYS.sync, own.sync ?? { uid, meta: {} });
  },
  loadSync: () => read(KEYS.sync),
  saveSync: (sync) => write(KEYS.sync, sync),

  loadAll() {
    return { ...this.loadSyncable(), daily: this.loadDaily(), settings: this.loadSettings() };
  },
  // Sustituye todo por una copia ya validada. Antes guarda lo que había; si no
  // cabe, no toca nada y devuelve false. Una copia antigua no trae rutina
  // (undefined): se queda la que hay.
  importAll({ log, notes, daily, settings, routine }) {
    const before = this.loadAll();
    if (!write(BACKUP_KEYS.beforeImport, before)) return false;
    const isSaved = write(KEYS.workoutLog, log)
      && write(KEYS.notes, notes)
      && (!daily || write(KEYS.daily, daily))
      && (!settings || write(KEYS.settings, readSettings(settings)))
      && (routine === undefined || write(KEYS.routine, routine));
    if (!isSaved) {
      write(KEYS.workoutLog, before.log);
      write(KEYS.notes, before.notes);
      write(KEYS.settings, before.settings);
      write(KEYS.routine, before.routine);
      if (before.daily) write(KEYS.daily, before.daily);
    }
    replaced.emit();
    return isSaved;
  },

  onLocalChange: local.subscribe,
  onReplaced: replaced.subscribe,
  onWriteError: failed.subscribe,
};
