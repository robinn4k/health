// Funciones puras sobre el historial y las series.
//
// Una serie guardada es { kg, reps, done, drops }: `kg` es el primer peso y
// `drops` los de las bajadas. Las antiguas no tienen `drops`. `reps` ya no se
// pide, pero se conserva si estaba.

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export const MAX_WEIGHTS = 4;

// "Tue Dec 22 2026_push" → { time, day: 'push' }. Devuelve null si no encaja.
// Se interpreta a mano para no depender de cómo lea Date.parse cada navegador.
export function parseLogKey(key) {
  const match = /^[A-Z][a-z]{2} ([A-Z][a-z]{2}) (\d{1,2}) (\d{4})_(\w+)$/.exec(key);
  if (!match) return null;
  const month = MONTHS.indexOf(match[1]);
  if (month === -1) return null;
  return { time: Date.UTC(Number(match[3]), month, Number(match[2])), day: match[4] };
}

// Claves del historial de la más reciente a la más antigua, por fecha real.
export function sortedLogKeys(log) {
  return Object.keys(log)
    .map(key => ({ key, parsed: parseLogKey(key) }))
    .filter(({ parsed }) => parsed)
    .sort((a, b) => b.parsed.time - a.parsed.time)
    .map(({ key }) => key);
}

const setWeights = (set) => [String(set.kg ?? ''), ...(set.drops ?? [])];
const hasData = (set) => Boolean(set) && (set.done || Number(set.kg) > 0);

// Series con datos de la última vez que se hizo el ejercicio, sin contar hoy.
export function getLastSets(log, exerciseId, today) {
  for (const key of sortedLogKeys(log)) {
    if (key.startsWith(`${today}_`)) continue;
    const sets = log[key]?.exercises?.[exerciseId];
    if (!Array.isArray(sets)) continue;
    const used = sets.filter(hasData);
    if (used.length > 0) return used;
  }
  return null;
}

// Fecha del último entreno con datos de un ejercicio, hoy incluido; 0 si no hay.
export function getLastTime(log, exerciseId, exceptDay) {
  const key = sortedLogKeys(log).find(k => {
    const sets = log[k]?.exercises?.[exerciseId];
    return !k.startsWith(`${exceptDay}_`) && Array.isArray(sets) && sets.some(hasData);
  });
  return key ? parseLogKey(key).time : 0;
}

// Pesos de la última vez, para enseñarlos. null si no se apuntó ninguno.
export function getLastWeights(lastSets) {
  const set = lastSets?.find(s => Number(s.kg) > 0) ?? lastSets?.find(s => s.kg !== '' && s.kg != null);
  return set ? setWeights(set) : null;
}

// Series de hoy listas para la pantalla. Una serie sin tocar propone los pesos de
// la última hecha hoy; si no hay, los de la última vez; si no, los de la rutina.
export function planSets(exercise, todaySets, lastSets) {
  const count = todaySets?.length || exercise.sets;
  // Una serie del formato antiguo no dice si hubo bajada: manda la rutina.
  const previous = lastSets?.filter(s => Array.isArray(s.drops) && s.kg !== '') ?? [];
  let lastDone = null;

  return Array.from({ length: count }, (_, i) => {
    const stored = todaySets?.[i];
    const isOwn = Boolean(stored) && (stored.done || (stored.kg ?? '') !== '');
    let weights;
    if (exercise.kind === 'timed') weights = [];
    else if (isOwn) weights = setWeights(stored);
    else if (lastDone) weights = lastDone;
    else if (previous.length > 0) weights = setWeights(previous[Math.min(i, previous.length - 1)]);
    else weights = exercise.weights;

    if (stored?.done) lastDone = weights;
    return { weights, done: Boolean(stored?.done), isOwn, reps: stored?.reps ?? '' };
  });
}

// Las series sin tocar se guardan vacías para que sigan proponiendo pesos.
export function toStoredSets(sets) {
  return sets.map(({ weights, done, isOwn, reps }) => (
    isOwn || done
      ? { kg: weights[0] ?? '', reps, done, drops: weights.slice(1) }
      : { kg: '', reps, done: false, drops: [] }
  ));
}

export const isFinished = (storedSets) => Boolean(storedSets?.length) && storedSets.every(s => s.done);

const hasDoneSet = (session) => Object.values(session?.exercises ?? {})
  .some(sets => Array.isArray(sets) && sets.some(s => s?.done));

const DAY = 24 * 60 * 60 * 1000;
const UPPER = ['push', 'pull'];

// Última sesión anterior a hoy con alguna serie hecha: { time, day }.
export function getLastSession(log, today, days = ['push', 'pull', 'pierna']) {
  for (const key of sortedLogKeys(log)) {
    if (today && key.startsWith(`${today}_`)) continue;
    const parsed = parseLogKey(key);
    if (days.includes(parsed.day) && hasDoneSet(log[key])) return parsed;
  }
  return null;
}

// Días desde la última vez que se hizo un día de la rutina; null si nunca.
export function getDaysSince(log, day, today) {
  const last = getLastSession(log, today, [day]);
  return last && Math.round((parseLogKey(`${today}_x`).time - last.time) / DAY);
}

// ¿Toca Pierna? Con una vez por semana, a los 7 días; con dos, a los 4. Si nunca se
// ha hecho, se cuenta desde el primer entreno.
function isLegsDue(log, today, times) {
  if (!times) return false;
  const first = sortedLogKeys(log).findLast(key => hasDoneSet(log[key]));
  if (!first) return false;
  const days = getDaysSince(log, 'pierna', today) ?? (parseLogKey(`${today}_x`).time - parseLogKey(first).time) / DAY;
  return days >= Math.ceil(7 / times);
}

// Lo empezado hoy; si no hay nada, Pierna si ya toca, y si no, el contrario del
// último Push o Pull. legTimes: veces por semana de Pierna (0: no proponerla).
export function suggestDay(log, today, legTimes = 0) {
  for (const day of ['push', 'pull', 'pierna']) {
    if (hasDoneSet(log[`${today}_${day}`])) return day;
  }
  if (isLegsDue(log, today, legTimes)) return 'pierna';
  return getLastSession(log, today, UPPER)?.day === 'push' ? 'pull' : 'push';
}

// "6,8" → "6.8". null si no es un peso válido.
export function parseWeight(text) {
  const clean = text.trim().replace(',', '.');
  return /^\d{1,3}(\.\d{1,2})?$/.test(clean) ? String(Number(clean)) : null;
}

export function stepWeight(weight, delta) {
  return String(Math.max(0, Math.round((Number(weight) + delta) * 100) / 100));
}

export const formatNumber = (weight) => String(weight).replace('.', ',');

// Texto de un peso dentro de un disco.
export function formatWeight(exercise, weight) {
  if (weight === '') return '?';
  if (exercise.kind !== 'added') return formatNumber(weight);
  return Number(weight) === 0 ? 'Cuerpo' : `+${formatNumber(weight)}`;
}

// Resumen de una serie: "24 → 14 kg", "+15 kg → sin lastre", "30-45 s".
export function formatWeights(exercise, weights) {
  if (exercise.kind === 'timed') return exercise.time;
  if (weights.every(w => w === '')) return 'Sin peso apuntado';
  if (exercise.kind === 'added') {
    if (weights.every(w => Number(w) === 0)) return 'Peso corporal';
    return weights.map(w => (Number(w) === 0 ? 'sin lastre' : `+${formatNumber(w)} kg`)).join(' → ');
  }
  return `${weights.map(w => formatWeight(exercise, w)).join(' → ')} kg`;
}
