import { useMemo } from 'react';
import { usePersistentState } from '../../shared/hooks/usePersistentState';
import { getToday, storage } from '../../shared/storage/storage';
import { countRecentSets } from '../body/muscleLoad';
import { getLastSession, getLastSets, suggestDay } from './workoutLog';

export function useWorkoutLog() {
  const [log, setLog] = usePersistentState(storage.loadWorkoutLog, storage.saveWorkoutLog);
  const today = getToday();
  const todayKey = (day) => `${today}_${day}`;

  const recentSets = useMemo(() => countRecentSets(log, today), [log, today]);

  return {
    suggestedDay: suggestDay(log, today),
    lastSession: getLastSession(log, today),
    recentSets,
    getTodaySets: (day) => log[todayKey(day)]?.exercises || {},
    getLastSets: (exerciseId) => getLastSets(log, exerciseId, today),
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
