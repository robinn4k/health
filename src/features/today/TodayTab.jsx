import { useState } from 'react';
import Button, { IconButton } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { SettingsIcon } from '../../shared/ui/icons';
import SettingsSheet from '../settings/SettingsSheet';
import { formatSets, getMuscleLoad } from '../body/muscleLoad';
import { isFinished } from '../workout/workoutLog';

const WEAKEST_COUNT = 4;

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const formatDate = (date, options) => capitalize(date.toLocaleDateString('es-ES', options));

export default function TodayTab({ daily, workout, routine, settings, goTo }) {
  const [showSettings, setShowSettings] = useState(false);
  const { lastSession } = workout;
  const { days } = routine;

  const day = days.find(d => d.id === (daily.activeDay ?? workout.suggestedDay)) ?? days[0];
  const sets = workout.getTodaySets(day.id);
  const total = day.exercises.length;
  // Un ejercicio cambiado por su alternativa cuenta igual.
  const done = day.exercises.filter(ex => isFinished(sets[ex.id]) || isFinished(sets[ex.alternative?.id])).length;
  const hasStarted = Object.values(sets).some(list => list.some(s => s.done));
  const muscles = getMuscleLoad(workout.recentSets);
  // Los que empatan con el último de la lista y no caben en ella.
  const tied = muscles.slice(WEAKEST_COUNT).filter(m => m.sets === muscles[WEAKEST_COUNT - 1].sets).length;
  const hasRecent = muscles.at(-1).sets > 0;
  const isLegsProposal = !daily.activeDay && !hasStarted && day.id === 'pierna';
  const isComplete = total > 0 && done === total;

  return (
    <div className="px-5 pt-4 pb-6 grid gap-4 wide:grid-cols-2 wide:items-start wide:gap-6">
      <header className="flex items-end justify-between gap-3 wide:col-span-2">
        <div>
          <p className="text-small font-semibold text-muted">{formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1 className="font-display text-hero">Hoy</h1>
        </div>
        <IconButton label="Ajustes" icon={SettingsIcon} onClick={() => setShowSettings(true)} />
      </header>

      <section className="rounded-card bg-surface p-5">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-small font-semibold text-accent-text">{hasStarted ? 'Entreno de hoy' : 'Hoy toca'}</p>
            <h2 className="font-display text-hero wrap-anywhere">{day.name}</h2>
            <p className="mt-1 text-small text-muted">{day.subtitle}</p>
          </div>
          <ProgressRing done={done} total={total} />
        </div>
        {isLegsProposal && (
          <p className="mt-3 text-small">
            {workout.daysSinceLegs === null ? 'Aún no la has hecho nunca.' : `La última vez fue hace ${workout.daysSinceLegs} días.`}
          </p>
        )}
        <Button variant="primary" size="lg" className="mt-5 w-full" onClick={() => goTo('workout')}>
          {isComplete ? 'Ver el entreno' : hasStarted ? 'Seguir' : 'Empezar'}
        </Button>
        {isLegsProposal && (
          <Button variant="outline" className="mt-2 w-full" onClick={() => daily.setActiveDay(workout.suggestedUpper)}>
            Hoy prefiero {days.find(d => d.id === workout.suggestedUpper).name}
          </Button>
        )}
      </section>

      <div className="grid gap-4">
        <div>
          <p className="text-small text-muted">
            {lastSession
              ? `Último entreno: ${days.find(d => d.id === lastSession.day).name}, ${new Date(lastSession.time).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}.`
              : 'Aún no hay entrenos anteriores. Al marcar tu primera serie, aquí verás el último.'}
          </p>
          {workout.sessions.length > 0 && <Button variant="outline" className="mt-3 w-full" onClick={() => goTo('progress')}>Ver mi progreso</Button>}
        </div>

        <Card title="Músculos menos trabajados">
          {hasRecent ? (
            <>
              <p className="text-small text-muted">En los últimos 7 días</p>
              <ul className="mt-2">
                {muscles.slice(0, WEAKEST_COUNT).map(({ id, name, sets }) => (
                  <li key={id} className="flex justify-between gap-3 border-b border-line last:border-b-0 py-2 text-body">
                    {name} <span className="font-semibold">{formatSets(sets)}</span>
                  </li>
                ))}
              </ul>
              {tied > 0 && (
                <p className="text-small text-muted mt-2">Y {tied} más con {formatSets(muscles[WEAKEST_COUNT - 1].sets)}.</p>
              )}
              <Button variant="outline" className="w-full mt-4" onClick={() => goTo('body', 'sets')}>Ver todos</Button>
            </>
          ) : (
            <p className="text-small text-muted">No hay series marcadas en los últimos 7 días. Cuando marques alguna, aquí verás qué músculos van por detrás.</p>
          )}
        </Card>
      </div>

      {showSettings && <SettingsSheet settings={settings} onClose={() => setShowSettings(false)} />}
    </div>
  );
}

// Los ejercicios hechos, en un anillo como los de Actividad.
function ProgressRing({ done, total }) {
  return (
    <div
      role="progressbar" aria-label="Ejercicios hechos" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} aria-valuetext={`${done} de ${total}`}
      className="relative grid size-27 shrink-0 place-items-center"
    >
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="11" aria-hidden="true" className="absolute inset-0 -rotate-90">
        <circle cx="50" cy="50" r="44" className="stroke-fill" />
        {done > 0 && <circle cx="50" cy="50" r="44" pathLength="1" strokeLinecap="round" strokeDasharray={`${done / total} 1`} className="stroke-accent" />}
      </svg>
      <span className="text-center font-figure text-title font-bold">{done}/{total}</span>
    </div>
  );
}
