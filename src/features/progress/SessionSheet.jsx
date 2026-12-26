import BottomSheet from '../../shared/ui/BottomSheet';
import { getExercise } from '../body/exercises';
import { getBase } from '../routine/routine';
import { formatWeights } from '../workout/workoutLog';
import { formatDate } from './format';

// Un entreno anterior, serie a serie.
export default function SessionSheet({ session, dayName, onClose }) {
  return (
    <BottomSheet title={`${dayName}, ${formatDate(session.time, { day: 'numeric', month: 'long' })}`} onClose={onClose}>
      <ul className="rounded-card bg-surface px-4">
        {session.exercises.map(({ id, sets }) => {
          const exercise = getExercise(id);
          const base = exercise ? getBase(id) : {};
          return (
            <li key={id} className="border-b border-line last:border-b-0 py-3">
              <h3 className="text-body font-semibold">{exercise?.name ?? 'Un ejercicio que ya no está en la app'}</h3>
              <ol className="mt-1 grid gap-1 text-small text-muted">
                {sets.map((weights, i) => <li key={i}>Serie {i + 1}: {formatWeights(base, weights)}</li>)}
              </ol>
            </li>
          );
        })}
      </ul>
    </BottomSheet>
  );
}
