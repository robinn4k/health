// Lógica pura de la sincronización.
//
// Los datos se parten en registros pequeños (una sesión, una nota, la rutina) para no subir
// todo en cada cambio. `meta[id] = { h, t, up }` guarda, por registro, la huella
// de su contenido, cuándo cambió y si ya está en la nube. h = null: borrado.
// Si un registro cambió en dos sitios, gana el cambio más reciente.

const LOG = 'log:';
const NOTE = 'note:';
const ROUTINE = 'routine';

// Las versiones anteriores a la rutina borrarían de la nube cualquier registro
// que no conozcan, pero se saltan los que no son JSON: de ahí el prefijo. Esta ya
// no toca lo que no conoce.
const ROUTINE_PREFIX = 'v1:';
const isKnown = (id) => id === ROUTINE || id.startsWith(LOG) || id.startsWith(NOTE);

const encode = (id, value) => (id === ROUTINE ? ROUTINE_PREFIX : '') + JSON.stringify(value);

function decode(id, text) {
  if (id !== ROUTINE) return JSON.parse(text);
  if (!text.startsWith(ROUTINE_PREFIX)) throw new Error('formato desconocido');
  return JSON.parse(text.slice(ROUTINE_PREFIX.length));
}

// Marca de los datos anteriores a la nube: cualquier registro de la nube los gana.
const BEFORE_CLOUD = 1;

export function toRecords({ log, notes, routine }) {
  const records = {};
  for (const [key, value] of Object.entries(log)) records[LOG + key] = value;
  for (const [key, value] of Object.entries(notes)) records[NOTE + key] = value;
  if (routine) records[ROUTINE] = routine;
  return records;
}

export function fromRecords(records) {
  const log = {};
  const notes = {};
  for (const [id, value] of Object.entries(records)) {
    if (id.startsWith(LOG)) log[id.slice(LOG.length)] = value;
    else if (id.startsWith(NOTE)) notes[id.slice(NOTE.length)] = value;
  }
  return { log, notes, routine: records[ROUTINE] ?? null };
}

function fingerprint(value) {
  const text = JSON.stringify(value);
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  return `${text.length}.${(a >>> 0).toString(36)}.${(b >>> 0).toString(36)}`;
}

// Compara los datos con `meta` y apunta lo que ha cambiado desde la última vez.
// meta = null: primera vez en este dispositivo.
export function trackChanges(records, meta, now) {
  const time = meta ? now : BEFORE_CLOUD;
  const next = { ...meta };
  for (const [id, value] of Object.entries(records)) {
    const h = fingerprint(value);
    if (next[id]?.h !== h) next[id] = { h, t: time, up: false };
  }
  for (const id of Object.keys(next)) {
    if (isKnown(id) && !Object.hasOwn(records, id) && next[id].h !== null) next[id] = { h: null, t: now, up: false };
  }
  return next;
}

// remote: { [id]: { v: texto JSON o null si se borró, t } }
export function mergeRemote(records, meta, remote) {
  const nextRecords = { ...records };
  const nextMeta = {};
  let changed = false;

  for (const [id, own] of Object.entries(meta)) {
    if (!Object.hasOwn(remote, id)) nextMeta[id] = { ...own, up: false };
  }
  for (const [id, { v, t }] of Object.entries(remote)) {
    const own = meta[id];
    if (!isKnown(id)) {
      if (own) nextMeta[id] = own;
      continue;
    }
    let value = null;
    if (v !== null) {
      try {
        value = decode(id, v);
      } catch {
        if (own) nextMeta[id] = { ...own, up: false };
        continue;
      }
    }
    const h = v === null ? null : fingerprint(value);
    if (own && own.h === h) {
      nextMeta[id] = { h, t: Math.max(own.t, t), up: true };
    } else if (own && own.t > t) {
      nextMeta[id] = { ...own, up: false };
    } else {
      nextMeta[id] = { h, t, up: true };
      if (h === null) delete nextRecords[id];
      else nextRecords[id] = value;
      changed ||= h !== null || Object.hasOwn(records, id);
    }
  }
  return { records: nextRecords, meta: nextMeta, changed };
}

export function pendingUploads(records, meta) {
  return Object.entries(meta)
    .filter(([id, { up }]) => !up && isKnown(id))
    .map(([id, { h, t }]) => ({ id, t, v: h === null ? null : encode(id, records[id]) }));
}

// Solo da por subido lo que no haya vuelto a cambiar mientras se subía.
export function markUploaded(meta, uploads) {
  const next = { ...meta };
  for (const { id, t } of uploads) {
    if (next[id]?.t === t) next[id] = { ...next[id], up: true };
  }
  return next;
}
