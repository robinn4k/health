import { useState } from 'react';
import { useIsWide } from '../../shared/hooks/useIsWide';
import Button from '../../shared/ui/Button';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import ExerciseCatalog from '../body/ExerciseCatalog';
import { getExercise } from '../body/exercises';
import { preloadImages } from '../workout/ExerciseImage';
import DayEditor from './DayEditor';
import MuscleTotals from './MuscleTotals';
import { addExercise } from './routine';

const PANELS = [
  { value: 'day', label: 'Mi rutina' },
  { value: 'catalog', label: 'Añadir ejercicios' },
];

// Editor de la rutina. En el móvil, la rutina o el catálogo; en pantallas anchas,
// los dos a la vez. Cada cambio se guarda al momento.
export default function RoutineTab({ daily, workout, routine, settings, goTo }) {
  const isWide = useIsWide();
  const [dayId, setDayId] = useState(daily.activeDay ?? workout.suggestedDay);
  const [panel, setPanel] = useState('day');
  const [message, setMessage] = useState('');
  const [isConfirming, setIsConfirming] = useState(false);
  const day = routine.days.find(d => d.id === dayId) ?? routine.days[0];

  function handleAdd(toDayId, id) {
    routine.change(r => addExercise(r, toDayId, id));
    preloadImages([getExercise(id)]);
    setMessage(`${getExercise(id).name}: añadido a ${routine.days.find(d => d.id === toDayId).name}.`);
  }

  const dayPanel = (
    <>
      <DayEditor key={day.id} day={day} routine={routine} workout={workout} onMessage={setMessage} />
      {!isWide && (
        <Button variant="primary" className="mt-4 w-full" onClick={() => { setPanel('catalog'); window.scrollTo(0, 0); }}>Añadir ejercicios</Button>
      )}
      <MuscleTotals days={routine.days} weekly={settings.weekly} />
    </>
  );
  const catalog = <ExerciseCatalog key="catalog" days={routine.days} addTo={day} onAdd={handleAdd} isWide={isWide} />;

  return (
    <div className="px-5 pt-4 pb-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-long lg:text-hero">Editar rutina</h1>
        <div className="flex flex-wrap gap-2">
          <Button disabled={!routine.canUndo} onClick={() => { routine.undo(); setMessage('Cambio deshecho.'); }}>Deshacer</Button>
          <Button variant="primary" onClick={() => goTo('workout')}>Listo</Button>
        </div>
      </header>

      <div className="mt-4 lg:max-w-107">
        <SegmentedToggle label="Día" options={routine.days.map(d => ({ value: d.id, label: d.name }))} value={day.id} onChange={setDayId} />
      </div>
      {!isWide && (
        <div className="mt-2">
          <SegmentedToggle label="Qué ver" options={PANELS} value={panel} onChange={setPanel} />
        </div>
      )}
      <p role="status" className="mt-3 min-h-5 text-small text-muted">{message || 'Los cambios se guardan solos.'}</p>

      {isWide ? (
        <div className="mt-3 grid grid-cols-[428px_minmax(0,1fr)] items-start gap-10">
          <section aria-label="Mi rutina">{dayPanel}</section>
          <section aria-label="Añadir ejercicios">{catalog}</section>
        </div>
      ) : (
        <div className="mt-3">{panel === 'day' ? dayPanel : catalog}</div>
      )}

      {(isWide || panel === 'day') && routine.isCustom && (
        <div className="mt-8 lg:max-w-107">
          {isConfirming ? (
            <div role="alertdialog" aria-label="Volver a la rutina original" className="rounded-card border-2 border-accent-text p-4">
              <p className="text-body font-semibold">¿Volver a la rutina original?</p>
              <p className="mt-1 text-small text-muted">Se quitan todos tus cambios en los tres días. Los entrenos guardados no cambian.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button onClick={() => setIsConfirming(false)}>Cancelar</Button>
                <Button variant="accent" onClick={() => { routine.reset(); setIsConfirming(false); setMessage('Has vuelto a la rutina original.'); }}>Volver</Button>
              </div>
            </div>
          ) : (
            <Button variant="quiet" className="mx-auto" onClick={() => setIsConfirming(true)}>Volver a la rutina original</Button>
          )}
        </div>
      )}
    </div>
  );
}
