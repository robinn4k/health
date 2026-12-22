import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { Disclosure } from '../../shared/ui/Card';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { WEEKLY_OPTIONS } from '../../shared/storage/storage';
import { workoutDays } from '../workout/data/workout';
import { formatNumber } from '../workout/workoutLog';
import { countRoutineSets, getMuscleLoad } from './muscleLoad';

const VIEWS = [
  { value: 'recent', label: 'Últimos 7 días' },
  { value: 'routine', label: 'Mi rutina' },
];
const TIMES = WEEKLY_OPTIONS.map(value => ({ value, label: String(value) }));

const EXERCISE_NAMES = Object.fromEntries(
  workoutDays.flatMap(day => day.exercises).flatMap(ex => [ex, ex.alternative]).filter(Boolean).map(ex => [ex.id, ex.name])
);

export const formatSets = (sets) => `${formatNumber(sets)} ${sets === 1 ? 'serie' : 'series'}`;

export default function BodyTab({ workout, settings, goTo }) {
  const [view, setView] = useState('recent');
  const [openId, setOpenId] = useState(null);

  const isRecent = view === 'recent';
  const muscles = getMuscleLoad(isRecent ? workout.recentSets : countRoutineSets(workoutDays, settings.weekly));
  const max = muscles.at(-1).sets;

  return (
    <div className="px-5 pt-4 pb-6">
      <h1 className="font-display text-hero mb-4">Cuerpo</h1>
      <SegmentedToggle label="Qué contar" options={VIEWS} value={view} onChange={setView} />

      {!isRecent && (
        <section className="mt-5">
          <h2 className="text-body font-semibold mb-2">Veces por semana</h2>
          <div className="grid gap-2">
            {workoutDays.map(day => (
              <div key={day.id} className="flex items-center gap-3">
                <span className="w-16 text-body">{day.name}</span>
                <div className="flex-1">
                  <SegmentedToggle
                    label={`Veces por semana: ${day.name}`}
                    options={TIMES}
                    value={settings.weekly[day.id]}
                    onChange={(times) => settings.update({ weekly: { ...settings.weekly, [day.id]: times } })}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {max === 0 ? (
        <div className="mt-10 grid gap-4 text-center">
          <p className="text-body text-muted">
            {isRecent ? 'No has marcado ninguna serie en los últimos 7 días.' : 'Elige cuántas veces entrenas cada día.'}
          </p>
          {isRecent && <Button variant="primary" size="lg" onClick={() => goTo('workout')}>Ir a Entreno</Button>}
        </div>
      ) : (
        <>
          <p className="text-small text-muted mt-5">
            De menos a más trabajado{isRecent ? ', solo con las series que has marcado' : ' en una semana, contando también la prensa opcional'}.
          </p>
          <div className="mt-2 border-t border-line">
            {muscles.map(muscle => (
              <Disclosure
                key={muscle.id}
                title={muscle.name}
                aside={<MuscleSets sets={muscle.sets} max={max} />}
                isOpen={openId === muscle.id}
                onToggle={() => setOpenId(openId === muscle.id ? null : muscle.id)}
              >
                <ExerciseSets exercises={muscle.exercises} isRecent={isRecent} />
              </Disclosure>
            ))}
          </div>
        </>
      )}

      <p className="text-small text-muted mt-6">
        Mide series, no crecimiento. Cada serie suma 1 al músculo principal y 0,5 a los secundarios; con bajadas de peso sigue siendo una serie.
      </p>
    </div>
  );
}

function MuscleSets({ sets, max }) {
  return (
    <span className="flex w-40 items-center gap-3">
      <span className="h-2 flex-1 rounded-full bg-surface">
        <span className="block h-full rounded-full bg-accent" style={{ width: `${(sets / max) * 100}%` }} />
      </span>
      <span className="w-18 text-right text-small font-semibold">{formatSets(sets)}</span>
    </span>
  );
}

function ExerciseSets({ exercises, isRecent }) {
  if (exercises.length === 0) {
    return <p className="text-small text-muted">{isRecent ? 'Ninguna serie en 7 días.' : 'Ningún ejercicio con estas veces por semana.'}</p>;
  }
  return (
    <ul className="grid gap-3">
      {exercises.map(({ id, sets, isPrimary }) => (
        <li key={id} className="flex justify-between gap-3">
          <span>
            <span className="block text-body">{EXERCISE_NAMES[id]}</span>
            <span className="block text-small text-muted">{isPrimary ? 'Principal' : 'Secundario'}</span>
          </span>
          <span className="shrink-0 text-small font-semibold">{formatSets(sets)}</span>
        </li>
      ))}
    </ul>
  );
}
