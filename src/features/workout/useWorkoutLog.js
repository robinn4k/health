import { useMemo } from 'react';
import { usePersistentState } from '../../shared/hooks/usePersistentState';
import { getToday, storage } from '../../shared/storage/storage';
import { countRecentSets } from '../body/muscleLoad';
import { getSessions } from '../progress/progress';
import { getDaysSince, getLastSession, getLastSets, getLastTime, suggestDay } from './workoutLog';

// days: los de la rutina. weekly: veces por semana que se hace cada uno.
export function useWorkoutLog(days, weekly) {
  const [log, setLog] = usePersistentState(storage.loadWorkoutLog, storage.saveWorkoutLog);
  const today = getToday();
  const todayKey = (day) => `${today}_${day}`;

  const recentSets = useMemo(() => countRecentSets(log, today), [log, today]);

  const sessions = useMemo(() => getSessions(log, today), [log, today]);
  const hasLegs = days.find(d => d.id === 'pierna').exercises.length > 0;

  return {
    sessions,
    suggestedDay: suggestDay(log, today, hasLegs ? weekly.pierna : 0),
    // Lo que tocaría sin contar Pierna, y cuántos días hace de ella (null: nunca).
    suggestedUpper: suggestDay(log, today),
    daysSinceLegs: getDaysSince(log, 'pierna', today),
    lastSession: getLastSession(log, today),
    recentSets,
    getTodaySets: (day) => log[todayKey(day)]?.exercises || {},
    getLastSets: (exerciseId) => getLastSets(log, exerciseId, today),
    // Los de la última vez que cuentan para proponer pesos: si después se han
    // cambiado en la rutina, mandan los de la rutina.
    getProposedSets: ({ id, since }) => (
      since !== undefined && getLastTime(log, id, today) <= since ? null : getLastSets(log, id, today)
    ),
    getLastTime: (exerciseId) => getLastTime(log, exerciseId),
    updateSets(day, exerciseId, sets) {
      const key = todayKey(day);
      setLog(prev => ({
        ...prev,
        [key]: { day, exercises: { ...prev[key]?.exercises, [exerciseId]: sets } },
      }));
    },
    resetToday(day) {
      const key = todayKey(day);
      setLog(({ [key]: _removed, ...rest }) => rest);
    },
  };
}
