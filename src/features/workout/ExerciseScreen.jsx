import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { CheckIcon } from '../../shared/ui/icons';
import ExerciseImage from './ExerciseImage';
import Plates, { PLATE_NAMES } from './Plates';
import WeightStepper from './WeightStepper';
import { formatWeights, getLastWeights } from './workoutLog';

const LONG_NAME = 28; // letras; con más, la pantalla no cabe sin bajar

// Un ejercicio a pantalla completa. Las series ya vienen con los pesos de la
// última vez: si se repiten, basta un toque en «Serie hecha».
export default function ExerciseScreen({ exercise, sets, lastSets, next, note, onChangeSets, onSetDone, onResumeRest, onNext, onShowDetail }) {
  const [plate, setPlate] = useState(0);
  const pending = sets.findIndex(s => !s.done);
  const isDone = pending === -1;
  const active = isDone ? sets.length - 1 : pending;
  const { weights } = sets[active];
  const selected = Math.min(plate, weights.length - 1);
  const lastWeights = getLastWeights(lastSets);

  const patchSet = (index, changes) => sets.map((s, i) => (i === index ? { ...s, ...changes } : s));

  function handleDone() {
    setPlate(0);
    onSetDone(patchSet(active, { done: true }));
  }

  return (
    <div className="flex flex-1 flex-col wide:my-auto wide:grid wide:flex-none wide:grid-cols-2 wide:gap-x-10">
      <div>
        <div className="flex justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className={`font-display text-balance ${exercise.name.length > LONG_NAME ? 'text-title' : 'text-long wide:text-hero'} short:text-title`}>{exercise.name}</h1>
            {exercise.hint && <p className="mt-2 text-small text-muted">{exercise.hint}</p>}
            <p className="mt-2 text-small text-muted">
              {lastWeights
                ? <>Última vez: <span className="font-semibold text-text">{formatWeights(exercise, lastWeights)}</span></>
                : lastSets && exercise.kind === 'timed' ? 'Hecho la última vez' : 'Primera vez'}
            </p>
          </div>
          <button type="button" aria-label="Imagen, nota y opciones" onClick={onShowDetail} className="w-24 shrink-0 self-start wide:w-[36%]">
            <ExerciseImage key={exercise.id} exercise={exercise} />
          </button>
        </div>
        {note && <p className="mt-3 rounded-control glass px-3 py-2 text-small">{note}</p>}
      </div>

      <div className="mt-4 flex rounded-full bg-fill p-0.5 glass-rim wide:col-start-1 wide:row-start-2 wide:mb-11 wide:self-end">
        {sets.map((set, i) => (
          <button
            key={i}
            type="button"
            disabled={!set.done}
            aria-label={set.done ? `Serie ${i + 1} hecha. Tocar para desmarcar` : `Serie ${i + 1}`}
            onClick={() => onChangeSets(patchSet(i, { done: false, isOwn: true }))}
            className={`flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full px-2 text-small font-semibold ${
              set.done ? 'text-done' : i === active ? 'bg-thumb glass-rim' : 'text-muted'
            }`}
          >
            Serie {i + 1}{set.done && <CheckIcon size={18} />}
          </button>
        ))}
      </div>

      <div className="my-auto py-4 wide:col-start-2 wide:row-start-1 short:py-0">
        <Plates exercise={exercise} weights={weights} selected={selected} onSelect={setPlate} />
      </div>

      <div className="sticky bottom-nav z-10 -mx-5 px-5 backdrop-blur-xl wide:backdrop-blur-none pt-3 wide:static wide:col-start-2 wide:row-start-2 wide:mx-0 wide:px-0 short:pt-0">
        {exercise.kind !== 'timed' && !isDone && (
          <div className="mb-3">
            <WeightStepper
              key={`${active}-${selected}`}
              label={exercise.kind === 'added' ? 'Lastre' : PLATE_NAMES[selected]}
              hidesLabel={exercise.kind !== 'added'}
              unit="kg"
              weight={weights[selected]}
              step={exercise.step}
              onChange={(weight) => onChangeSets(patchSet(active, {
                isOwn: true, weights: weights.map((w, i) => (i === selected ? weight : w)),
              }))}
            />
          </div>
        )}
        {isDone
          ? <Button variant="primary" size="lg" className="w-full" onClick={onNext}>{next ? 'Siguiente ejercicio' : 'Terminar'}</Button>
          : <Button variant="primary" size="lg" className="w-full" onClick={handleDone}>Serie hecha</Button>}
        <div className="flex items-center gap-3">
          {onResumeRest && (
            <button type="button" onClick={onResumeRest} className="my-2 min-h-11 shrink-0 short:my-0 rounded-full glass px-4 text-small font-semibold text-accent-text">
              Volver al descanso
            </button>
          )}
          <button type="button" onClick={onNext} className="min-h-11 min-w-0 flex-1 text-small text-muted" disabled={!next}>
            {next ? `Después: ${next.name}` : 'Es el último ejercicio'}
          </button>
        </div>
      </div>
    </div>
  );
}
