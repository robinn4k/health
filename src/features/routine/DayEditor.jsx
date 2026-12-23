import { useState } from 'react';
import { ChevronIcon } from '../../shared/ui/icons';
import { formatSets } from '../body/muscleLoad';
import { ExerciseThumb } from '../workout/ExerciseImage';
import { formatWeights, planSets } from '../workout/workoutLog';
import ItemEditor from './ItemEditor';
import { MAX_DAY_NAME, renameDay } from './routine';

// Los ejercicios de un día. Al tocar uno se abre para cambiarlo.
export default function DayEditor({ day, routine, workout, onMessage }) {
  const [openId, setOpenId] = useState(null);
  const [name, setName] = useState(null); // lo que se está escribiendo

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
          className="min-h-12 w-full rounded-control border-2 border-line bg-bg px-3 text-body"
        />
      </label>
      <p className="mt-4 text-small text-muted">
        {day.exercises.length === 0
          ? 'Este día no tiene ejercicios. Añade el primero desde el catálogo.'
          : `${day.exercises.length} ${day.exercises.length === 1 ? 'ejercicio' : 'ejercicios'} y ${formatSets(day.exercises.reduce((sum, e) => sum + e.sets, 0))}. Toca uno para cambiarlo.`}
      </p>

      {day.exercises.length > 0 && (
        <ol className="mt-2 border-t border-line">
          {day.exercises.map((exercise, i) => {
            const isOpen = exercise.id === openId;
            // Los pesos que Entreno va a proponer.
            const [{ weights }] = planSets(exercise, undefined, workout.getProposedSets(exercise));
            return (
              <li key={exercise.id} className="border-b border-line">
                <button
                  type="button" aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : exercise.id)}
                  className="flex w-full items-center gap-3 py-3 text-left"
                >
                  <ExerciseThumb exercise={exercise} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-semibold">{i + 1}. {exercise.name}</span>
                    <span className="block text-small text-muted">{formatSets(exercise.sets)} · {formatWeights(exercise, weights)}</span>
                    {exercise.alternative && <span className="block text-small text-muted">O bien: {exercise.alternative.name}</span>}
                  </span>
                  <span className={`text-muted ${isOpen ? 'rotate-180' : ''}`}><ChevronIcon size={20} /></span>
                </button>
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
