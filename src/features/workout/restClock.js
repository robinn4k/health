const KEEP = 15 * 60 * 1000; // un descanso saltado se puede recuperar un cuarto de hora

// Un descanso guardado, si todavía sirve: en marcha ({ endsAt, total }) o saltado
// ({ left, total, skippedAt }).
export function readRest(saved, now) {
  if (!(saved?.total > 0)) return null;
  const isRunning = saved.endsAt > now;
  const isSkipped = saved.left > 0 && now - saved.skippedAt < KEEP;
  return isRunning || isSkipped ? saved : null;
}

// Saltar lo deja en pausa; volver sigue por donde iba.
export const skipRest = ({ endsAt, total }, now) => (endsAt > now ? { left: endsAt - now, total, skippedAt: now } : null);
export const resumeRest = ({ left, total }, now) => ({ endsAt: now + left, total });

// Lo que queda de descanso, con centésimas: 43270 ms → «00:43,27».
export function formatRest(ms) {
  const hundredths = Math.max(0, Math.ceil(ms / 10));
  const two = (value) => String(value).padStart(2, '0');
  return `${two(Math.floor(hundredths / 6000))}:${two(Math.floor(hundredths / 100) % 60)},${two(hundredths % 100)}`;
}
