import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { ChevronIcon } from '../../shared/ui/icons';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { formatSets } from '../body/muscleLoad';
import { getExercise } from '../body/exercises';
import { getBase } from '../routine/routine';
import { ExerciseThumb } from '../workout/ExerciseImage';
import { formatWeights } from '../workout/workoutLog';
import ExerciseProgress from './ExerciseProgress';
import { formatChange, formatDate } from './format';
import { getAllProgress } from './progress';
import SessionSheet from './SessionSheet';

const VIEWS = [
  { value: 'exercises', label: 'Ejercicios' },
  { value: 'sessions', label: 'Entrenos' },
];
const PAGE = 40;

// «Progreso»: el peso de cada ejercicio y los entrenos anteriores. Se abre desde Hoy.
export default function ProgressTab({ workout, routine, goTo }) {
  const [view, setView] = useState('exercises');
  const [limit, setLimit] = useState(PAGE);
  const [open, setOpen] = useState(null);
  const { sessions } = workout;

  const isExercises = view === 'exercises';
  const rows = isExercises ? getAllProgress(sessions) : sessions;
  const getDayName = (id) => routine.days.find(d => d.id === id)?.name ?? 'Entreno';

  function changeView(next) {
    setView(next);
    setLimit(PAGE);
  }

  return (
    <div className="px-5 pt-4 pb-6">
      <header className="mb-4 flex items-center justify-between gap-3">
        <h1 className="font-display text-hero">Progreso</h1>
        <Button onClick={() => goTo('today')}>Volver</Button>
      </header>
      <SegmentedToggle label="Qué ver" options={VIEWS} value={view} onChange={changeView} />

      {rows.length === 0 ? (
        <div className="mt-5">
          <p className="text-body">Aún no hay entrenos. Cuando marques tu primera serie, aparecerá aquí.</p>
          <Button variant="outline" className="mt-3 w-full" onClick={() => goTo('workout')}>Ir a Entreno</Button>
        </div>
      ) : (
        <ul className="mt-4 rounded-card bg-surface px-4 wide:grid wide:grid-cols-2 wide:gap-x-8">
          {rows.slice(0, limit).map(row => (isExercises ? (
            <Row key={row.id} onClick={() => setOpen(row)} title={row.name} image={<ExerciseThumb exercise={getExercise(row.id)} />}>
              {row.points.length > 0 ? formatWeights(getBase(row.id), row.points.at(-1).weights) : `Última vez: ${formatDate(row.history.at(-1).time)}`}
              {formatChange(row) && <span className="block">{formatChange(row)}</span>}
            </Row>
          ) : (
            <Row key={row.key} onClick={() => setOpen(row)} title={getDayName(row.day)}>
              {formatDate(row.time, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
              <span className="block">
                {row.exercises.length} {row.exercises.length === 1 ? 'ejercicio' : 'ejercicios'}, {formatSets(row.exercises.reduce((sum, { sets }) => sum + sets.length, 0))}
              </span>
            </Row>
          )))}
        </ul>
      )}
      {rows.length > limit && <Button className="mt-3 w-full" onClick={() => setLimit(limit + PAGE)}>Ver más: quedan {rows.length - limit}</Button>}

      {open && (isExercises
        ? <ExerciseProgress progress={open} onClose={() => setOpen(null)} />
        : <SessionSheet session={open} dayName={getDayName(open.day)} onClose={() => setOpen(null)} />)}
    </div>
  );
}

function Row({ title, image, onClick, children }) {
  return (
    <li className="border-b border-line last:border-b-0">
      <button type="button" onClick={onClick} className="flex w-full items-center gap-3 py-3 text-left">
        {image}
        <span className="min-w-0 flex-1">
          <span className="block text-body font-semibold">{title}</span>
          <span className="mt-1 block text-small text-muted">{children}</span>
        </span>
        <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>
      </button>
    </li>
  );
}
