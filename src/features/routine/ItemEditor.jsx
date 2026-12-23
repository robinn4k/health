import { useState } from 'react';
import Button, { IconButton } from '../../shared/ui/Button';
import { MinusIcon, PlusIcon } from '../../shared/ui/icons';
import Select from '../../shared/ui/Select';
import { LEVEL_NAMES } from '../body/data/catalog';
import { getExercise } from '../body/exercises';
import ExerciseSheet from '../body/ExerciseSheet';
import { PLATE_NAMES } from '../workout/Plates';
import WeightStepper from '../workout/WeightStepper';
import { MAX_WEIGHTS } from '../workout/workoutLog';
import {
  MAX_SETS, getAlternatives, isInDay, moveToDay, removeExercise, setAlternative, swapPlaces, updateExercise,
} from './routine';

// Todo lo que se puede cambiar de un ejercicio de la rutina.
export default function ItemEditor({ day, exercise, weights, routine, workout, onMessage }) {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const { id, name, sets, kind } = exercise;
  const index = day.exercises.findIndex(e => e.id === id);
  const previous = day.exercises[index - 1];
  const next = day.exercises[index + 1];
  const alternatives = getAlternatives(day, exercise);

  const setSets = (value) => routine.change(r => updateExercise(r, day.id, id, { sets: value }), `sets-${day.id}-${id}`);
  const setWeights = (value) => routine.change(
    r => updateExercise(r, day.id, id, { weights: value, since: workout.getLastTime(id) }),
    `weights-${day.id}-${id}`
  );

  return (
    <div className="grid gap-5 pb-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-body">Series</span>
        <span className="flex items-center gap-4">
          <IconButton label="Quitar una serie" icon={MinusIcon} disabled={sets <= 1} className="bg-surface disabled:opacity-40" onClick={() => setSets(sets - 1)} />
          <span aria-live="polite" className="w-5 text-center font-display text-title">{sets}</span>
          <IconButton label="Añadir una serie" icon={PlusIcon} disabled={sets >= MAX_SETS} className="bg-surface disabled:opacity-40" onClick={() => setSets(sets + 1)} />
        </span>
      </div>

      {kind !== 'timed' && (
        <div className="grid gap-3">
          {weights.map((weight, i) => (
            <WeightStepper
              key={i}
              label={kind === 'added' ? `${PLATE_NAMES[i]}: lastre` : PLATE_NAMES[i]}
              unit="kg" weight={weight} step={exercise.step}
              onChange={(value) => setWeights(weights.with(i, value))}
            />
          ))}
          <div className="grid grid-cols-2 gap-2">
            <Button disabled={weights.length <= 1} onClick={() => setWeights(weights.slice(0, -1))}>Quitar bajada</Button>
            <Button disabled={weights.length >= MAX_WEIGHTS} onClick={() => setWeights([...weights, weights.at(-1)])}>Añadir bajada</Button>
          </div>
          <p className="text-small text-muted">Si cambias los pesos, Entreno te propondrá estos la próxima vez. Después, los de tu último entreno.</p>
        </div>
      )}

      <Select
        label="Alternativa, por si está ocupado"
        value={exercise.alternative?.id ?? ''}
        onChange={(value) => routine.change(r => setAlternative(r, day.id, id, value || null))}
      >
        <option value="">Ninguna</option>
        {[3, 2, 1].map(level => (
          <optgroup key={level} label={LEVEL_NAMES[level]}>
            {alternatives.filter(e => e.level === level).map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
          </optgroup>
        ))}
      </Select>

      <div className="grid grid-cols-2 gap-2">
        <Button disabled={!previous} onClick={() => routine.change(r => swapPlaces(r, day.id, id, previous.id))}>Subir</Button>
        <Button disabled={!next} onClick={() => routine.change(r => swapPlaces(r, day.id, id, next.id))}>Bajar</Button>
        {routine.days.filter(d => d.id !== day.id).map(other => (
          <Button
            key={other.id}
            disabled={isInDay(other, id)}
            onClick={() => { routine.change(r => moveToDay(r, day.id, other.id, id)); onMessage(`${name}: pasado a ${other.name}.`); }}
          >
            Pasar a {other.name}
          </Button>
        ))}
        <Button onClick={() => setIsSheetOpen(true)}>Ver cómo se hace</Button>
        <Button
          variant="outline" className="text-accent-text"
          onClick={() => {
            routine.change(r => removeExercise(r, day.id, id));
            onMessage(`${name}: quitado de ${day.name}. Tus pesos siguen guardados.`);
          }}
        >
          Quitar
        </Button>
      </div>

      {isSheetOpen && <ExerciseSheet exercise={getExercise(id)} days={routine.days} onClose={() => setIsSheetOpen(false)} />}
    </div>
  );
}
