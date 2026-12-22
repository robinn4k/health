import BottomSheet from '../../shared/ui/BottomSheet';
import { workoutDays } from '../workout/data/workout';
import ExerciseImage, { ImageCredit } from '../workout/ExerciseImage';
import { STRETCHES } from './data/stretches';
import { formatSets } from './muscleLoad';

const EXERCISE_NAMES = Object.fromEntries(
  workoutDays.flatMap(day => day.exercises).flatMap(ex => [ex, ex.alternative]).filter(Boolean).map(ex => [ex.id, ex.name])
);

export default function MuscleSheet({ muscle, period, onClose }) {
  const stretch = STRETCHES[muscle.id];

  return (
    <BottomSheet title={muscle.name} onClose={onClose}>
      <p className="text-body text-muted">{formatSets(muscle.sets)} {period}</p>

      {muscle.exercises.length > 0 && (
        <ul className="mt-4 grid gap-3">
          {muscle.exercises.map(({ id, sets, isPrimary }) => (
            <li key={id} className="flex justify-between gap-3">
              <span>
                <span className="block text-body">{EXERCISE_NAMES[id]}</span>
                <span className="block text-small text-muted">{isPrimary ? 'Principal' : 'Secundario'}</span>
              </span>
              <span className="shrink-0 text-small font-semibold">{formatSets(sets)}</span>
            </li>
          ))}
        </ul>
      )}

      <section className="mt-6 border-t border-line pt-5">
        <h3 className="font-display text-title">Si se tensa</h3>
        {stretch ? (
          <>
            <ExerciseImage exercise={stretch} className="mx-auto mt-3 w-45" />
            <ImageCredit />
            <p className="mt-2 text-body font-semibold">{stretch.name}</p>
            <p className="mt-1 text-body">{stretch.text}</p>
            <p className="mt-2 text-small text-muted">
              De 20 a 30 segundos por lado, sin rebotes ni dolor. Si tienes una lesión, pregunta antes a tu fisio.
            </p>
          </>
        ) : (
          <p className="mt-2 text-small text-muted">Aún no hay un estiramiento para este músculo. Pregunta a tu fisio cuál te conviene.</p>
        )}
      </section>
    </BottomSheet>
  );
}
