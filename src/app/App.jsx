import { useEffect, useState } from 'react';
import BottomNav from './BottomNav';
import { tabs } from './tabs';
import { useRoutine } from '../features/routine/useRoutine';
import { useWorkoutLog } from '../features/workout/useWorkoutLog';
import { useDailyState } from '../shared/hooks/useDailyState';
import { useNotes } from '../shared/hooks/useNotes';
import { usePersistentState } from '../shared/hooks/usePersistentState';
import { useSettings } from '../shared/hooks/useSettings';
import { storage } from '../shared/storage/storage';

const navTabs = tabs.filter(tab => !tab.parent);

export default function App() {
  const [tabId, setTabId] = usePersistentState(storage.loadTab, storage.saveTab);
  const [view, setView] = useState(); // vista con la que se abre la pestaña, si se pide una
  const [hasWriteError, setHasWriteError] = useState(false);
  const daily = useDailyState();
  const routine = useRoutine();
  const notes = useNotes();
  const settings = useSettings();
  const workout = useWorkoutLog(routine.days, settings.weekly);

  useEffect(() => storage.onWriteError(() => setHasWriteError(true)), []);

  const { id: activeId, Screen, parent, isWide } = tabs.find(t => t.id === tabId) ?? tabs[0];

  function goTo(id, nextView) {
    setTabId(id);
    setView(nextView);
    window.scrollTo(0, 0);
  }

  return (
    <div className="pl-rail pr-safe-right">
      <div className="fixed inset-x-0 top-0 z-40 h-safe-top bg-status-bar backdrop-blur-xl" />
      <main className={`mx-auto ${isWide ? 'max-w-wide' : 'max-w-app wide:max-w-page'} pt-safe-top pb-nav`}>
        {hasWriteError && (
          <p role="alert" className="bg-accent text-on-accent px-5 py-3 text-small font-semibold">
            No se ha podido guardar el último cambio. Exporta una copia desde Hoy → Ajustes y libera espacio en el móvil.
          </p>
        )}
        <Screen daily={daily} workout={workout} routine={routine} notes={notes} settings={settings} initialView={view} goTo={goTo} />
      </main>
      <BottomNav tabs={navTabs} activeId={parent ?? activeId} onChange={(id) => goTo(id)} />
    </div>
  );
}
