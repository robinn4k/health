import { fromRecords, markUploaded, mergeRemote, pendingUploads, toRecords, trackChanges } from './records.js';

// Une el almacenamiento local con la nube. `storage` y `remote` se inyectan para
// poder probarlo sin navegador ni Firebase.
export function createSyncEngine({ storage, remote, uid, now = Date.now }) {
  let running = Promise.resolve();

  function readLocal() {
    const { log, notes } = storage.loadSyncable();
    const saved = storage.loadSync();
    const records = toRecords(log, notes);
    const isKnown = saved?.uid === uid;
    return { records, meta: trackChanges(records, isKnown ? saved.meta : null, now()), isKnown };
  }

  async function push() {
    const { records, meta } = readLocal();
    storage.saveSync({ uid, meta });
    const uploads = pendingUploads(records, meta);
    if (uploads.length === 0) return;
    await remote.upload(uid, uploads);
    storage.saveSync({ uid, meta: markUploaded(readLocal().meta, uploads) });
  }

  async function pull() {
    const downloaded = await remote.download(uid);
    // Se lee después de descargar, para incluir lo escrito mientras tanto.
    const local = readLocal();
    if (!local.isKnown) storage.backupBeforeCloud();
    const merged = mergeRemote(local.records, local.meta, downloaded);
    if (merged.changed) storage.replaceSyncable(fromRecords(merged.records));
    storage.saveSync({ uid, meta: merged.meta });
  }

  // De una en una: dos sincronizaciones a la vez se pisarían.
  function enqueue(task) {
    const result = running.then(task);
    running = result.catch(() => {});
    return result;
  }

  return {
    isKnownDevice: () => storage.loadSync()?.uid === uid,
    syncAll: () => enqueue(async () => { await pull(); await push(); }),
    pushChanges: () => enqueue(push),
  };
}
