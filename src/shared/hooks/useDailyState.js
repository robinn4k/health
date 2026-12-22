import { useEffect } from 'react';
import { getToday, storage } from '../storage/storage';
import { usePersistentState } from './usePersistentState';

const DEFAULTS = {
  isTraining: true, selectedSnacks: [], openCards: [], activeDay: null, exerciseIds: {}, swaps: [],
};

// Una copia importada puede traer cualquier cosa.
function hasSameType(saved, value) {
  if (value === null) return typeof saved === 'string';
  return saved != null && typeof saved === typeof value && Array.isArray(saved) === Array.isArray(value);
}

function load() {
  const saved = storage.loadDaily();
  const daily = Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) => (
    [key, hasSameType(saved?.[key], value) ? saved[key] : value]
  )));
  return { ...daily, date: getToday() };
}

const toggle = (list, item) => (list.includes(item) ? list.filter(i => i !== item) : [...list, item]);

// Estado que se reinicia cada día: comidas, snacks y por dónde va el entreno.
export function useDailyState() {
  const [daily, setDaily] = usePersistentState(load, storage.saveDaily);
  const patch = (changes) => setDaily(prev => ({ ...prev, ...changes(prev) }));

  // La app puede quedarse abierta de un día para otro.
  useEffect(() => {
    const check = () => setDaily(prev => (prev.date === getToday() ? prev : load()));
    const timer = setInterval(check, 60 * 1000);
    document.addEventListener('visibilitychange', check);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [setDaily]);

  return {
    ...daily,
    setIsTraining: (isTraining) => patch(() => ({ isTraining })),
    setActiveDay: (activeDay) => patch(() => ({ activeDay })),
    setExercise: (day, id) => patch(({ exerciseIds }) => ({
      activeDay: day, exerciseIds: { ...exerciseIds, [day]: id },
    })),
    toggleSwap: (id) => patch(({ swaps }) => ({ swaps: toggle(swaps, id) })),
    toggleCard: (id) => patch(({ openCards }) => ({ openCards: toggle(openCards, id) })),
    // Como mucho 2 snacks: al elegir un tercero sale el más antiguo.
    toggleSnack: (id) => patch(({ selectedSnacks }) => ({
      selectedSnacks: selectedSnacks.includes(id)
        ? selectedSnacks.filter(s => s !== id)
        : [...selectedSnacks.slice(-1), id],
    })),
    resetNutrition: () => patch(() => ({
      isTraining: DEFAULTS.isTraining, selectedSnacks: [], openCards: [],
    })),
  };
}
