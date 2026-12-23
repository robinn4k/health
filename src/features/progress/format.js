import { formatNumber } from '../workout/workoutLog.js';

// Las fechas del historial están en UTC.
export function formatDate(time, options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return new Date(time).toLocaleDateString('es-ES', { timeZone: 'UTC', ...options });
}

export function formatChange({ change, isAssisted, points }) {
  if (change === null) return null;
  const since = `desde el ${formatDate(points[0].time)}`;
  if (change === 0) return `Igual que ${since.slice('desde '.length)}`;
  return `${change > 0 ? '+' : '−'}${formatNumber(Math.abs(change))} kg${isAssisted ? ' de ayuda' : ''} ${since}`;
}
