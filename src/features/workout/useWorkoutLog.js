import { usePersistentState } from '../../shared/hooks/usePersistentState';
import { getToday, storage } from '../../shared/storage/storage';
import { getLastWeight } from './workoutLog';

export function useWorkoutLog() {
  const [log, setLog] = usePersistentState(storage.loadWorkoutLog, storage.saveWorkoutLog);
  const todayKey = (day) => `${getToday()}_${day}`;

  return {
    getTodaySets: (day) => log[todayKey(day)]?.exercises || {},
    getLastWeight: (exerciseId) => getLastWeight(log, exerciseId),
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
