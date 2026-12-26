import { useState } from 'react';
import { ChevronIcon, DragIcon } from '../../shared/ui/icons';
import { formatSets } from '../body/muscleLoad';
import { ExerciseThumb } from '../workout/ExerciseImage';
import { formatWeights, planSets } from '../workout/workoutLog';
import ItemEditor from './ItemEditor';
import { MAX_DAY_NAME, moveToPlace, renameDay } from './routine';
import { useDragSort } from './useDragSort';

// Los ejercicios de un día. Al tocar uno se abre para cambiarlo.
export default function DayEditor({ day, routine, workout, onMessage }) {
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState(null); // lo que se está escribiendo

  const drag = useDragSort({
    ids: day.exercises.map(e => e.id),
    onStart: () => setOpenId(null), // con uno abierto no se ve la lista
    onMove: (id, place) => {
      routine.change(r => moveToPlace(r, day.id, id, place));
      onMessage(`${day.exercises.find(e => e.id === id).name}: ahora es el ${place + 1}.`);
    },
  });

  function handleName(text) {
    setName(text);
    if (text.trim()) routine.change(r => renameDay(r, day.id, text), `name-${day.id}`);
  }

  return (
    <>
      <label className="block">
        <span className="mb-1 block text-small text-muted">Nombre del día</span>
        <input
          type="text" maxLength={MAX_DAY_NAME} enterKeyHint="done" autoComplete="off"
          value={name ?? day.name}
          onChange={(e) => handleName(e.target.value)}
          onBlur={() => setName(null)}
          onKeyDown={(e) => { if (e.key === 'Enter') e.target.blur(); }}
          className="min-h-12 w-full rounded-control bg-fill px-3 text-body"
        />
      </label>
      <p className="mt-4 text-small text-muted">
        {day.exercises.length === 0
          ? 'Este día no tiene ejercicios. Añade el primero desde el catálogo.'
          : `${day.exercises.length} ${day.exercises.length === 1 ? 'ejercicio' : 'ejercicios'} y ${formatSets(day.exercises.reduce((sum, e) => sum + e.sets, 0))}. Toca uno para cambiarlo, o arrastra las dos rayas para ordenarlos.`}
      </p>

      {day.exercises.length > 0 && (
        <ol ref={drag.listRef} className="mt-2 rounded-card bg-surface px-4">
          {day.exercises.map((exercise, i) => {
            const isOpen = exercise.id === openId;
            // Los pesos que Entreno va a proponer.
            const [{ weights }] = planSets(exercise, undefined, workout.getProposedSets(exercise));
            return (
              <li
                key={exercise.id} style={drag.getStyle(i)}
                className={`border-b border-line bg-surface last:border-b-0 ${drag.isDragging(i) ? 'relative z-10 rounded-control shadow-lg' : ''}`}
              >
                <div className="flex items-center gap-1">
                  <button
                    type="button" aria-label={`Mover ${exercise.name}. Arrastra o usa las flechas`}
                    className="-ml-3 grid h-16 w-11 shrink-0 cursor-grab touch-none place-items-center text-muted select-none"
                    {...drag.getHandleProps(i)}
                  >
                    <DragIcon size={22} />
                  </button>
                  <button
                    type="button" aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : exercise.id)}
                    className="flex min-w-0 flex-1 items-center gap-3 py-3 text-left"
                  >
                    <ExerciseThumb exercise={exercise} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body font-semibold">{i + 1}. {exercise.name}</span>
                      <span className="block text-small text-muted">{formatSets(exercise.sets)} · {formatWeights(exercise, weights)}</span>
                      {exercise.alternative && <span className="block text-small text-muted">O bien: {exercise.alternative.name}</span>}
                    </span>
                    <span className={`text-muted ${isOpen ? 'rotate-180' : ''}`}><ChevronIcon size={20} /></span>
                  </button>
                </div>
                {isOpen && (
                  <ItemEditor
                    day={day} exercise={exercise} weights={weights}
                    routine={routine} workout={workout} onMessage={onMessage}
                  />
                )}
              </li>
            );
          })}
        </ol>
      )}
    </>
  );
}
