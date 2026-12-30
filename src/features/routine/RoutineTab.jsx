import { useState } from 'react';
import { useIsWide } from '../../shared/hooks/useIsWide';
import Button from '../../shared/ui/Button';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import ExerciseCatalog from '../body/ExerciseCatalog';
import { getExercise } from '../body/exercises';
import { formatSets } from '../body/muscleLoad';
import { preloadImages } from '../workout/ExerciseImage';
import DayEditor from './DayEditor';
import MuscleTotals from './MuscleTotals';
import { PLANS } from './plans';
import { addExercise, applyPlan, hasPlan } from './routine';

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

  const plan = PLANS[day.id];

  function handlePlan() {
    routine.change(r => applyPlan(r, day.id, plan));
    preloadImages(plan.items.map(({ id }) => getExercise(id)));
    setMessage(`${plan.title}: puesto en ${day.name}. Con «Deshacer» vuelves a lo que tenías.`);
  }

  const dayPanel = (
    <>
      {plan && !hasPlan(day, plan) && (
        <section className="mb-5 rounded-card glass p-4">
          <h2 className="text-body font-semibold">{plan.title}</h2>
          <ol className="mt-1 list-inside list-decimal text-small text-muted">
            {plan.items.map(({ id, sets, alternative }) => (
              <li key={id}>{getExercise(id).name}{alternative && ` o ${getExercise(alternative).name.toLowerCase()}`} · {formatSets(sets)}</li>
            ))}
          </ol>
          <Button variant="outline" className="mt-3 w-full" onClick={handlePlan}>Usar este plan</Button>
          <p className="mt-2 text-small text-muted">Cambia los ejercicios de {day.name}. Tus pesos y entrenos guardados no se borran.</p>
        </section>
      )}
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
            <div role="alertdialog" aria-label="Volver a la rutina original" className="rounded-card glass p-4">
              <p className="text-body font-semibold">¿Volver a la rutina original?</p>
              <p className="mt-1 text-small text-muted">Se quitan todos tus cambios en los tres días. Los entrenos guardados no cambian.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <Button onClick={() => setIsConfirming(false)}>Cancelar</Button>
                <Button variant="primary" onClick={() => { routine.reset(); setIsConfirming(false); setMessage('Has vuelto a la rutina original.'); }}>Volver</Button>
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
