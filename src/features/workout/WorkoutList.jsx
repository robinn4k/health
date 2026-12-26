import { useState } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import { CheckIcon } from '../../shared/ui/icons';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { formatWeights, isFinished } from './workoutLog';

export default function WorkoutList({ days, dayId, items, currentId, storedSets, onChangeDay, onSelect, onReset, onEdit, onClose }) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <BottomSheet title="Entreno" onClose={onClose}>
      <SegmentedToggle label="Día" options={days.map(d => ({ value: d.id, label: d.name }))} value={dayId} onChange={onChangeDay} />
      <ol className="mt-4 rounded-card bg-surface px-4">
        {items.map(({ exercise, sets }, i) => {
          const done = sets.filter(s => s.done).length;
          return (
            <li key={exercise.id} className="border-b border-line last:border-b-0">
              <button
                type="button"
                aria-current={exercise.id === currentId ? 'step' : undefined}
                onClick={() => onSelect(exercise.id)}
                className="flex min-h-16 w-full items-center gap-3 py-2 text-left"
              >
                <span className={`grid size-9 shrink-0 place-items-center rounded-full font-semibold ${
                  exercise.id === currentId ? 'bg-accent text-on-accent' : 'bg-fill'
                }`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body font-semibold">{exercise.name}</span>
                  <span className="block text-small text-muted">{formatWeights(exercise, sets[0].weights)}</span>
                </span>
                {isFinished(storedSets[exercise.id])
                  ? <span className="text-done"><CheckIcon /><span className="sr-only">Hecho</span></span>
                  : <span className="text-small text-muted">{done}/{sets.length}</span>}
              </button>
            </li>
          );
        })}
      </ol>
      <Button variant="outline" className="mt-5 w-full" onClick={onEdit}>Editar rutina</Button>

      {Object.keys(storedSets).length > 0 && (isConfirming ? (
        <div className="mt-5 rounded-card bg-surface p-4">
          <p className="text-body font-semibold">¿Borrar las series de hoy?</p>
          <p className="mt-1 text-small text-muted">Los días anteriores no cambian.</p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button onClick={() => setIsConfirming(false)}>Cancelar</Button>
            <Button variant="primary" onClick={() => { onReset(); setIsConfirming(false); }}>Borrar</Button>
          </div>
        </div>
      ) : (
        <Button variant="quiet" className="mx-auto mt-3" onClick={() => setIsConfirming(true)}>Borrar las series de hoy</Button>
      ))}
    </BottomSheet>
  );
}
