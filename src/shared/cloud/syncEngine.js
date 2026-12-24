import { fromRecords, markUploaded, mergeRemote, pendingUploads, toRecords, trackChanges } from './records.js';

const isEmpty = ({ log, notes, routine }) => !routine && Object.keys(log).length + Object.keys(notes).length === 0;

// Une el almacenamiento local con la nube. `storage` y `remote` se inyectan para
// poder probarlo sin navegador ni Firebase.
//
// newcomerRoutine: la rutina de quien entra por primera vez, sin datos en ningún sitio.
export function createSyncEngine({ storage, remote, uid, newcomerRoutine = null, now = Date.now }) {
  let running = Promise.resolve();
  let isStopped = false;

  // Tras cada espera: quizá ya ha cerrado sesión y los datos son de otra cuenta.
  function check() {
    if (isStopped) throw new Error('sesión cerrada');
  }
  const isOtherAccount = () => {
    const saved = storage.loadSync();
    return Boolean(saved?.uid) && saved.uid !== uid;
  };

  function readLocal() {
    const saved = storage.loadSync();
    const records = toRecords(storage.loadSyncable());
    const isKnown = saved?.uid === uid;
    return { records, meta: trackChanges(records, isKnown ? saved.meta : null, now()), isKnown };
  }

  async function push() {
    check();
    if (isOtherAccount()) throw new Error('otra cuenta');
    const { records, meta } = readLocal();
    storage.saveSync({ uid, meta });
    const uploads = pendingUploads(records, meta);
    if (uploads.length === 0) return;
    await remote.upload(uid, uploads);
    check();
    storage.saveSync({ uid, meta: markUploaded(readLocal().meta, uploads) });
  }

  async function pull() {
    check();
    const downloaded = await remote.download(uid);
    check();
    // Solo tras descargar: una cuenta sin acceso falla antes y no toca nada.
    if (isOtherAccount()) storage.switchAccount(uid);
    if (newcomerRoutine && isEmpty(storage.loadSyncable()) && Object.keys(downloaded).length === 0) {
      storage.replaceSyncable({ log: {}, notes: {}, routine: newcomerRoutine });
    }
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
    stop: () => { isStopped = true; },
  };
}
