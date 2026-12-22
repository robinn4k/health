const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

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

export function getLastWeight(log, exerciseId) {
  for (const key of sortedLogKeys(log)) {
    const sets = log[key]?.exercises?.[exerciseId];
    if (!Array.isArray(sets)) continue;
    const withKg = sets.find(s => s?.kg > 0);
    if (withKg) return withKg.kg;
  }
  return null;
}
