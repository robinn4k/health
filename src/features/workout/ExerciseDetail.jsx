import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import NoteField from '../../shared/ui/NoteField';
import ExerciseImage from './ExerciseImage';
import { MAX_WEIGHTS } from './workoutLog';

export default function ExerciseDetail({ exercise, swapTo, sets, note, onChangeSets, onChangeNote, onSwap, onClose }) {
  const active = sets.findIndex(s => !s.done);
  const weights = sets[active]?.weights;
  const last = sets[sets.length - 1];

  const setWeights = (next) => onChangeSets(sets.map((s, i) => (i === active ? { ...s, isOwn: true, weights: next } : s)));

  return (
    <BottomSheet title={exercise.name} onClose={onClose}>
      <ExerciseImage exercise={exercise} className="mx-auto w-45" />
      {exercise.media && (
        <p className="mt-1 text-center text-label text-muted">
          Animación: <a href="https://gymvisual.com/" target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline">gymvisual.com</a>
        </p>
      )}
      <p className="mt-3 text-center text-body">{exercise.target}</p>

      <div className="mt-5 grid gap-4">
        {weights && exercise.kind !== 'timed' && (
          <Pair title="Bajadas de peso en esta serie">
            <Button disabled={weights.length === 1} onClick={() => setWeights(weights.slice(0, -1))}>Quitar una</Button>
            <Button disabled={weights.length >= MAX_WEIGHTS} onClick={() => setWeights([...weights, weights.at(-1)])}>Añadir una</Button>
          </Pair>
        )}
        <Pair title={`Series: ${sets.length}`}>
          <Button disabled={sets.length === 1 || last.done} onClick={() => onChangeSets(sets.slice(0, -1))}>Quitar una</Button>
          <Button
            disabled={sets.length >= 5}
            onClick={() => onChangeSets([...sets, { weights: last.weights, done: false, isOwn: false, reps: '' }])}
          >
            Añadir una
          </Button>
        </Pair>
        {swapTo && <Button className="w-full" onClick={onSwap}>Cambiar por {swapTo.name}</Button>}
        <NoteField key={exercise.id} note={note} onChange={onChangeNote} />
      </div>
    </BottomSheet>
  );
}

function Pair({ title, children }) {
  return (
    <section>
      <h3 className="mb-2 text-small text-muted">{title}</h3>
      <div className="grid grid-cols-2 gap-2">{children}</div>
    </section>
  );
}
