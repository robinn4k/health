import test from 'node:test';
import assert from 'node:assert/strict';
import { createSyncEngine } from '../src/shared/cloud/syncEngine.js';

const session = (kg) => ({ day: 'push', exercises: { butterfly: [{ kg, reps: '10', done: true }] } });

function fakeCloud() {
  const cloud = {
    docs: {}, uploads: 0, offline: false,
    async download() {
      if (cloud.offline) throw new Error('offline');
      return structuredClone(cloud.docs);
    },
    async upload(_uid, uploads) {
      if (cloud.offline) throw new Error('offline');
      cloud.uploads += uploads.length;
      for (const { id, v, t } of uploads) cloud.docs[id] = { v, t };
    },
  };
  return cloud;
}

let clock = 1000;
function device(remote, log = {}, notes = {}, routine = null) {
  const d = { log, notes, routine, sync: null, backup: null };
  const storage = {
    loadSyncable: () => ({ log: d.log, notes: d.notes, routine: d.routine }),
    replaceSyncable: ({ log, notes, routine }) => { d.log = log; d.notes = notes; d.routine = routine; },
    backupBeforeCloud: () => { d.backup ??= structuredClone({ log: d.log, notes: d.notes }); },
    loadSync: () => structuredClone(d.sync),
    saveSync: (s) => { d.sync = structuredClone(s); },
    switchAccount: (uid) => {
      d.stash[d.sync.uid] = structuredClone({ log: d.log, notes: d.notes, routine: d.routine, sync: d.sync });
      Object.assign(d, d.stash[uid] ?? { log: {}, notes: {}, routine: null, sync: { uid, meta: {} } });
    },
  };
  d.stash = {};
  d.logIn = (uid, cloud, newcomerRoutine) => {
    d.engine?.stop();
    d.engine = createSyncEngine({ storage, remote: cloud, uid, newcomerRoutine, now: () => ++clock });
  };
  d.logIn('yo', remote);
  return d;
}

test('sube lo que ya había en el móvil y un móvil nuevo lo recupera', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50') }, { ex_butterfly: 'asiento 3' });
  await a.engine.syncAll();
  const b = device(cloud);
  await b.engine.syncAll();
  assert.deepEqual([b.log, b.notes], [a.log, a.notes]);
});

test('sin cambios no vuelve a subir nada', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50') });
  await a.engine.syncAll();
  await a.engine.syncAll();
  await a.engine.pushChanges();
  assert.equal(cloud.uploads, 1);
});

test('junta sesiones distintas de dos dispositivos; en la misma gana la última', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50') });
  const b = device(cloud);
  await a.engine.syncAll();
  await b.engine.syncAll();
  a.log = { ...a.log, d2: session('60') };
  await a.engine.pushChanges();
  b.log = { ...b.log, d1: session('55'), d3: session('70') };
  await b.engine.syncAll();
  await a.engine.syncAll();
  assert.deepEqual(a.log, { d1: session('55'), d2: session('60'), d3: session('70') });
  assert.deepEqual(b.log, a.log);
});

test('lo borrado se borra en los demás y no reaparece', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50'), d2: session('60') });
  const b = device(cloud);
  await a.engine.syncAll();
  await b.engine.syncAll();
  a.log = { d2: session('60') };
  await a.engine.syncAll();
  await b.engine.syncAll();
  await a.engine.syncAll();
  assert.deepEqual(Object.keys(b.log), ['d2']);
  assert.deepEqual(Object.keys(a.log), ['d2']);
});

test('sin conexión no pierde nada y lo sube después', async () => {
  const cloud = fakeCloud();
  const a = device(cloud);
  await a.engine.syncAll();
  cloud.offline = true;
  a.log = { d1: session('50') };
  await assert.rejects(a.engine.pushChanges());
  await assert.rejects(a.engine.syncAll());
  assert.deepEqual(a.log, { d1: session('50') });
  cloud.offline = false;
  await a.engine.syncAll();
  assert.equal(JSON.parse(cloud.docs['log:d1'].v).exercises.butterfly[0].kg, '50');
});

test('lo escrito mientras se descarga o se sube no se pierde', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50') });
  const { download, upload } = cloud;
  cloud.download = async () => { const r = await download(); a.log = { ...a.log, d2: session('1') }; return r; };
  cloud.upload = async (...args) => { cloud.upload = upload; await upload(...args); a.log = { ...a.log, d2: session('2') }; };
  await a.engine.syncAll();
  await a.engine.pushChanges();
  assert.deepEqual(a.log, { d1: session('50'), d2: session('2') });
  assert.equal(JSON.parse(cloud.docs['log:d2'].v).exercises.butterfly[0].kg, '2');
});

test('primera vez en un móvil con datos propios: gana la nube y queda copia', async () => {
  const cloud = fakeCloud();
  await device(cloud, { d1: session('50') }).engine.syncAll();
  const b = device(cloud, { d1: session('99'), d2: session('60') });
  await b.engine.syncAll();
  assert.deepEqual(b.log, { d1: session('50'), d2: session('60') });
  assert.deepEqual(b.backup.log, { d1: session('99'), d2: session('60') });
  assert.ok(cloud.docs['log:d2']);
});

const routine = (name) => ({ days: [{ id: 'push', name, exercises: [{ id: 'butterfly', sets: 2, weights: ['86'] }] }] });

test('la rutina se sincroniza, gana el último cambio y volver a la original llega a todos', async () => {
  const cloud = fakeCloud();
  const a = device(cloud);
  const b = device(cloud);
  await a.engine.syncAll();
  await b.engine.syncAll();
  a.routine = routine('Uno');
  await a.engine.pushChanges();
  await b.engine.syncAll();
  assert.deepEqual(b.routine, routine('Uno'));
  b.routine = routine('Dos');
  await b.engine.pushChanges();
  await a.engine.syncAll();
  assert.deepEqual(a.routine, routine('Dos'));
  a.routine = null;
  await a.engine.syncAll();
  await b.engine.syncAll();
  assert.equal(b.routine, null);
});

test('un móvil sin rutina propia recibe la de la nube y no la borra', async () => {
  const cloud = fakeCloud();
  await device(cloud, {}, {}, routine('Uno')).engine.syncAll();
  const b = device(cloud, { d1: session('50') });
  await b.engine.syncAll();
  await b.engine.syncAll();
  assert.deepEqual(b.routine, routine('Uno'));
  assert.ok(cloud.docs.routine.v);
});

test('la rutina no es JSON en la nube: las versiones antiguas se la saltan en vez de borrarla', async () => {
  const cloud = fakeCloud();
  await device(cloud, {}, {}, routine('Uno')).engine.syncAll();
  assert.throws(() => JSON.parse(cloud.docs.routine.v));
});

test('no toca registros que no conoce, de una versión más nueva', async () => {
  const cloud = fakeCloud();
  cloud.docs.futuro = { v: '{"a":1}', t: 5 };
  const a = device(cloud, { d1: session('50') });
  await a.engine.syncAll();
  a.log = {};
  await a.engine.syncAll();
  assert.deepEqual(cloud.docs.futuro, { v: '{"a":1}', t: 5 });
});

test('otra cuenta en el mismo móvil: no se mezcla nada y al volver no falta nada', async () => {
  const [mine, theirs] = [fakeCloud(), fakeCloud()];
  const a = device(mine, { d1: session('50') }, { ex_butterfly: 'asiento 3' }, routine('Uno'));
  await a.engine.syncAll();
  // Algo que no llegó a subir antes de cerrar sesión.
  mine.offline = true;
  a.log = { ...a.log, d2: session('60') };
  await assert.rejects(a.engine.pushChanges());

  a.logIn('amiga', theirs);
  await a.engine.syncAll();
  assert.deepEqual([a.log, a.notes, a.routine, theirs.docs], [{}, {}, null, {}]);
  a.log = { d1: session('10') };
  await a.engine.pushChanges();
  assert.deepEqual(Object.keys(theirs.docs), ['log:d1']);

  mine.offline = false;
  a.logIn('yo', mine);
  await a.engine.syncAll();
  assert.deepEqual([a.log, a.routine], [{ d1: session('50'), d2: session('60') }, routine('Uno')]);
  assert.ok(mine.docs['log:d2']);
});

test('una cuenta sin acceso no toca los datos del móvil', async () => {
  const a = device(fakeCloud(), { d1: session('50') });
  await a.engine.syncAll();
  const before = structuredClone(a.sync);
  a.logIn('ajena', { download: async () => { throw new Error('permission-denied'); } });
  await assert.rejects(a.engine.syncAll());
  await assert.rejects(a.engine.pushChanges());
  assert.deepEqual([a.log, a.sync], [{ d1: session('50') }, before]);
});

test('una descarga que acaba tras cambiar de cuenta no hace nada', async () => {
  const cloud = fakeCloud();
  const a = device(cloud, { d1: session('50') });
  await a.engine.syncAll();
  const late = a.engine.syncAll();
  a.logIn('amiga', fakeCloud());
  const next = a.engine.syncAll();
  await assert.rejects(late);
  await next;
  assert.deepEqual([a.sync.uid, a.log], ['amiga', {}]);
});

test('solo quien empieza de cero recibe la rutina de inicio', async () => {
  const cloud = fakeCloud();
  const a = device(cloud);
  a.logIn('nueva', cloud, routine('Inicio'));
  await a.engine.syncAll();
  assert.deepEqual(a.routine, routine('Inicio'));
  assert.ok(cloud.docs.routine);

  const used = fakeCloud();
  await device(used, { d1: session('50') }).engine.syncAll();
  const b = device(used);
  b.logIn('yo', used, routine('Inicio'));
  await b.engine.syncAll();
  assert.equal(b.routine, null);
});
