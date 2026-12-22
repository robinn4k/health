// Lógica pura de la sincronización.
//
// Los datos se parten en registros pequeños (una sesión, una nota) para no subir
// todo en cada cambio. `meta[id] = { h, t, up }` guarda, por registro, la huella
// de su contenido, cuándo cambió y si ya está en la nube. h = null: borrado.
// Si un registro cambió en dos sitios, gana el cambio más reciente.

const LOG = 'log:';
const NOTE = 'note:';

// Marca de los datos anteriores a la nube: cualquier registro de la nube los gana.
const BEFORE_CLOUD = 1;

export function toRecords(log, notes) {
  const records = {};
  for (const [key, value] of Object.entries(log)) records[LOG + key] = value;
  for (const [key, value] of Object.entries(notes)) records[NOTE + key] = value;
  return records;
}

export function fromRecords(records) {
  const log = {};
  const notes = {};
  for (const [id, value] of Object.entries(records)) {
    if (id.startsWith(LOG)) log[id.slice(LOG.length)] = value;
    else if (id.startsWith(NOTE)) notes[id.slice(NOTE.length)] = value;
  }
  return { log, notes };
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
    if (!Object.hasOwn(records, id) && next[id].h !== null) next[id] = { h: null, t: now, up: false };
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
    let value = null;
    if (v !== null) {
      try {
        value = JSON.parse(v);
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
    .filter(([, { up }]) => !up)
    .map(([id, { h, t }]) => ({ id, t, v: h === null ? null : JSON.stringify(records[id]) }));
}

// Solo da por subido lo que no haya vuelto a cambiar mientras se subía.
export function markUploaded(meta, uploads) {
  const next = { ...meta };
  for (const { id, t } of uploads) {
    if (next[id]?.t === t) next[id] = { ...next[id], up: true };
  }
  return next;
}
