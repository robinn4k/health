import BottomNav from './BottomNav';
import { tabs } from './tabs';
import { AccountFooter } from '../shared/cloud/CloudGate';
import { useWorkoutLog } from '../features/workout/useWorkoutLog';
import { useDailyState } from '../shared/hooks/useDailyState';
import { useNotes } from '../shared/hooks/useNotes';
import { usePersistentState } from '../shared/hooks/usePersistentState';
import { storage } from '../shared/storage/storage';

export default function App() {
  const [tabId, setTabId] = usePersistentState(storage.loadTab, storage.saveTab);
  const daily = useDailyState();
  const workout = useWorkoutLog();
  const notes = useNotes();

  const { id: activeId, Screen } = tabs.find(t => t.id === tabId) ?? tabs[0];

  return (
    <div className="relative z-[1] w-full max-w-[640px] mx-auto min-h-dvh flex flex-col safe-top">
      <div className="flex-1 pb-24">
        <Screen daily={daily} workout={workout} notes={notes} />
        <AccountFooter />
      </div>
      <BottomNav tabs={tabs} activeId={activeId} onChange={setTabId} />
    </div>
  );
}
