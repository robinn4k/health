import { storage } from '../storage/storage';
import { usePersistentState } from './usePersistentState';

const DEFAULTS = { isTraining: true, selectedSnacks: [], openCards: [], activeDay: 'push' };

function load() {
  const saved = storage.loadDaily();
  return Object.fromEntries(Object.entries(DEFAULTS).map(([key, value]) => [key, saved?.[key] ?? value]));
}

// Estado que se reinicia cada día: comidas, snacks y día de entreno elegido.
export function useDailyState() {
  const [daily, setDaily] = usePersistentState(load, storage.saveDaily);
  const patch = (changes) => setDaily(prev => ({ ...prev, ...changes(prev) }));

  return {
    ...daily,
    setIsTraining: (isTraining) => patch(() => ({ isTraining })),
    setActiveDay: (activeDay) => patch(() => ({ activeDay })),
    toggleCard: (id) => patch(({ openCards }) => ({
      openCards: openCards.includes(id) ? openCards.filter(c => c !== id) : [...openCards, id],
    })),
    // Como mucho 2 snacks: al elegir un tercero sale el más antiguo.
    toggleSnack: (id) => patch(({ selectedSnacks }) => ({
      selectedSnacks: selectedSnacks.includes(id)
        ? selectedSnacks.filter(s => s !== id)
        : [...selectedSnacks.slice(-1), id],
    })),
    resetNutrition: () => patch(({ activeDay }) => ({ ...DEFAULTS, activeDay })),
  };
}
