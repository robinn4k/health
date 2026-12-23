import test from 'node:test';
import assert from 'node:assert/strict';
import { countData, createBackup, parseBackup } from '../src/shared/storage/backup.js';

const data = {
  log: { 'Tue Dec 22 2026_push': { day: 'push', exercises: { butterfly: [{ kg: '86', reps: '', done: true, drops: ['66', '46'] }] } } },
  notes: { ex_butterfly: 'asiento 3' },
  daily: { isTraining: true, date: 'Tue Dec 22 2026' },
  settings: { theme: 'dark', rest: 90 },
  routine: { days: [{ id: 'push', name: 'Push', exercises: [{ id: 'butterfly', sets: 2, weights: ['86', '66'], since: 5, alternative: { id: 'cruces-polea', sets: 2, weights: [''] } }] }] },
};
const file = (changes) => JSON.stringify({ app: 'plan-fitness', format: 1, data: { ...data, ...changes } });

test('exportar e importar devuelve lo mismo', () => {
  const result = parseBackup(createBackup(data, new Date('2026-12-22T10:00:00Z')));
  assert.deepEqual(result, { exportedAt: '2026-12-22T10:00:00.000Z', data });
  assert.deepEqual(countData(result.data), { sessions: 1, notes: 1 });
});

test('una copia con ejercicios por número se traduce al importarla', () => {
  const old = { 'Tue Dec 22 2026_push': { day: 'push', exercises: { 4: [{ kg: '80', reps: '8', done: true }] } } };
  const { log, notes } = parseBackup(file({ log: old, notes: { ex_push_4: 'x' } })).data;
  assert.deepEqual(Object.keys(log['Tue Dec 22 2026_push'].exercises), ['butterfly']);
  assert.deepEqual(notes, { ex_butterfly: 'x' });
});

test('la rutina: una copia antigua no la trae; null es la original', () => {
  assert.equal('routine' in parseBackup(file({ routine: undefined })).data, false);
  assert.equal(parseBackup(file({ routine: null })).data.routine, null);
});

test('rechaza lo que no es una copia válida', () => {
  const session = (sets) => ({ log: { 'Tue Dec 22 2026_push': { day: 'push', exercises: { butterfly: sets } } } });
  const bad = [
    '', 'hola', '[]', 'null', '{}',
    JSON.stringify({ app: 'otra', format: 1, data }),
    JSON.stringify({ app: 'plan-fitness', format: 2, data }),
    file({ log: undefined }), file({ log: [] }), file({ log: { a: 'x' } }), file({ notes: { a: 1 } }),
    file(session('x')), file(session([null])), file(session([{ kg: {} }])), file(session([{ kg: '1', done: 'si' }])),
    file(session([{ kg: '1', drops: '14' }])), file(session([{ kg: '1', drops: [14] }])),
    file({ routine: 'x' }), file({ routine: { days: [{ id: 'push', name: 'P', exercises: [{ id: 'butterfly', sets: 0, weights: [] }] }] } }),
    file({ routine: { days: [{ id: 'push', name: 'P', exercises: [{ id: 'butterfly', sets: 2, weights: [86] }] }] } }),
  ];
  for (const text of bad) assert.equal(typeof parseBackup(text).error, 'string', text);
});
