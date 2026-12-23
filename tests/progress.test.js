import assert from 'node:assert/strict';
import { test } from 'node:test';
import { getAllProgress, getChartPoints, getProgress, getSessions } from '../src/features/progress/progress.js';
import { formatChange } from '../src/features/progress/format.js';
import { getDaysSince, getLastSession, suggestDay } from '../src/features/workout/workoutLog.js';

const TODAY = 'Thu Dec 24 2026';
const set = (kg, done = true, drops) => ({ kg, reps: '', done, ...(drops && { drops }) });
const session = (day, exercises) => ({ day, exercises });
const progressOf = (id, log) => getProgress(id, getSessions(log, TODAY));

test('un punto por día, en orden, con la mejor serie y la mejor marca', () => {
  const log = {
    'Tue Dec 22 2026_push': session('push', { butterfly: [set('90', true, ['70']), set('86')] }),
    'Mon Nov 30 2026_push': session('push', { butterfly: [set('9')] }),
    'Tue Dec 1 2026_push': session('push', { butterfly: [set('100')] }),
    'Tue Dec 1 2026_pull': session('pull', { butterfly: [set('80')] }),
  };
  const { points, best, change, history } = progressOf('butterfly', log);
  assert.deepEqual(points.map(p => p.kg), [9, 100, 90]);
  assert.deepEqual(points.at(-1).weights, ['90', '70']);
  assert.equal(history[1].sets, 2);
  assert.equal(best.kg, 100);
  assert.equal(change, 81);
});

test('lo de hoy sin marcar no cuenta; lo antiguo con peso, sí', () => {
  const sets = { butterfly: [set('200', false)] };
  assert.equal(progressOf('butterfly', { [`${TODAY}_push`]: session('push', sets) }), null);
  assert.equal(progressOf('butterfly', { 'Tue Dec 1 2026_push': session('push', sets) }).best.kg, 200);
  assert.deepEqual(getSessions({ 'Tue Dec 1 2026_push': session('push', { butterfly: [set('', false)] }) }, TODAY), []);
});

test('en los asistidos, menos ayuda es mejor', () => {
  const p = progressOf('dominadas-asistidas', {
    'Tue Dec 1 2026_pull': session('pull', { 'dominadas-asistidas': [set('40'), set('30')] }),
    'Tue Dec 8 2026_pull': session('pull', { 'dominadas-asistidas': [set('20')] }),
    'Tue Dec 15 2026_pull': session('pull', { 'dominadas-asistidas': [set('25')] }),
  });
  assert.deepEqual(p.points.map(x => x.kg), [30, 20, 25]);
  assert.equal(p.best.kg, 20);
  assert.match(formatChange(p), /^−5 kg de ayuda/);
});

test('sin lastre es un 0; una máquina sin peso no es una marca', () => {
  const log = { 'Tue Dec 1 2026_push': session('push', { dominadas: [set('0')], butterfly: [set('')], 'no-existe': [set('5')] }) };
  assert.equal(progressOf('dominadas', log).best.kg, 0);
  assert.equal(progressOf('butterfly', log).best, null);
  assert.equal(progressOf('butterfly', log).history.length, 1);
  assert.deepEqual(getAllProgress(getSessions(log, TODAY)).map(p => p.id), ['dominadas', 'butterfly']);
});

test('aguanta datos raros en el historial', () => {
  const log = { 'Tue Dec 1 2026_push': { day: 'push' }, 'Wed Dec 2 2026_push': session('push', { butterfly: 'x', dominadas: [null, set('5')] }), x: null };
  assert.deepEqual(getSessions(log, TODAY).map(s => s.exercises.map(e => e.id)), [['dominadas']]);
});

test('la gráfica reparte los puntos por fecha y no divide por cero', () => {
  const points = [{ time: 0, kg: 10 }, { time: 1, kg: 20 }, { time: 4, kg: 15 }];
  assert.deepEqual(getChartPoints(points).dots, [{ x: 0, y: 0 }, { x: 0.25, y: 1 }, { x: 1, y: 0.5 }]);
  assert.deepEqual(getChartPoints([{ time: 0, kg: 5 }, { time: 2, kg: 5 }]).dots, [{ x: 0, y: 0.5 }, { x: 1, y: 0.5 }]);
});

test('propone Pierna cuando ya toca, según las veces por semana', () => {
  const done = (day) => session(day, { x: [set('1')] });
  const log = (legs) => ({ 'Mon Dec 14 2026_push': done('push'), 'Wed Dec 23 2026_push': done('push'), ...(legs && { [legs]: done('pierna') }) });
  assert.equal(suggestDay({}, TODAY, 1), 'push');
  assert.equal(suggestDay(log(), TODAY, 1), 'pierna');
  assert.equal(suggestDay(log(), TODAY, 0), 'pull');
  assert.equal(suggestDay({ 'Wed Dec 23 2026_push': done('push') }, TODAY, 1), 'pull');
  assert.equal(suggestDay(log('Thu Dec 17 2026_pierna'), TODAY, 1), 'pierna');
  assert.equal(suggestDay(log('Fri Dec 18 2026_pierna'), TODAY, 1), 'pull');
  assert.equal(suggestDay(log('Sun Dec 20 2026_pierna'), TODAY, 2), 'pierna');
  assert.equal(suggestDay({ ...log(), [`${TODAY}_pull`]: done('pull') }, TODAY, 1), 'pull');
  assert.equal(getDaysSince(log('Fri Dec 18 2026_pierna'), 'pierna', TODAY), 6);
  assert.equal(getDaysSince(log(), 'pierna', TODAY), null);
  assert.equal(getLastSession(log('Tue Dec 22 2026_pierna'), TODAY).day, 'push');
  assert.equal(getLastSession(log('Tue Dec 22 2026_pierna'), TODAY, ['pierna']).day, 'pierna');
});
