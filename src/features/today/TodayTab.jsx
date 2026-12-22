import { useState } from 'react';
import Button, { IconButton } from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import { SettingsIcon } from '../../shared/ui/icons';
import SettingsSheet from '../settings/SettingsSheet';
import { MACROS_REST, MACROS_TRAIN } from '../nutrition/data/meals';
import DayToggle from '../nutrition/DayToggle';
import MacroSummary from '../nutrition/MacroSummary';
import { workoutDays } from '../workout/data/workout';
import { isFinished } from '../workout/workoutLog';

const capitalize = (text) => text[0].toUpperCase() + text.slice(1);
const formatDate = (date, options) => capitalize(date.toLocaleDateString('es-ES', options));

export default function TodayTab({ daily, workout, settings, goTo }) {
  const [showSettings, setShowSettings] = useState(false);
  const { lastSession } = workout;

  const day = workoutDays.find(d => d.id === (daily.activeDay ?? workout.suggestedDay)) ?? workoutDays[0];
  const sets = workout.getTodaySets(day.id);
  const total = day.exercises.length;
  // Un ejercicio cambiado por su alternativa cuenta igual.
  const done = day.exercises.filter(ex => isFinished(sets[ex.id]) || isFinished(sets[ex.alternative?.id])).length;
  const hasStarted = Object.values(sets).some(list => list.some(s => s.done));
  const isComplete = done === total;

  return (
    <div className="px-5 pt-4 pb-6 grid gap-4">
      <header className="flex items-start justify-between gap-3">
        <h1 className="font-display text-hero">{formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}</h1>
        <IconButton label="Ajustes" icon={SettingsIcon} onClick={() => setShowSettings(true)} />
      </header>

      <section className="rounded-card bg-accent text-on-accent p-5">
        <p className="text-small font-semibold">{hasStarted ? 'Entreno de hoy' : 'Hoy toca'}</p>
        <h2 className="font-display text-figure mt-1">{day.name}</h2>
        <p className="text-body mt-2">{day.subtitle}</p>
        <div
          role="progressbar" aria-label="Ejercicios hechos" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}
          className="mt-5 flex gap-1"
        >
          {day.exercises.map((ex, i) => (
            <span key={ex.id} className={`h-2 flex-1 rounded-full bg-on-accent ${i < done ? '' : 'opacity-30'}`} />
          ))}
        </div>
        <p className="text-small mt-2">{done} de {total} ejercicios</p>
        <Button size="lg" className="w-full mt-4 bg-white text-accent!" onClick={() => goTo('workout')}>
          {isComplete ? 'Ver el entreno' : hasStarted ? 'Seguir' : 'Empezar'}
        </Button>
      </section>

      <p className="text-small text-muted">
        {lastSession
          ? `Último entreno: ${workoutDays.find(d => d.id === lastSession.day).name}, ${new Date(lastSession.time).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })}.`
          : 'Aún no hay entrenos anteriores. Al marcar tu primera serie, aquí verás el último.'}
      </p>

      <Card title="Comida">
        <DayToggle isTraining={daily.isTraining} setIsTraining={daily.setIsTraining} />
        <MacroSummary macros={daily.isTraining ? MACROS_TRAIN : MACROS_REST} />
        <Button variant="outline" className="w-full mt-4" onClick={() => goTo('nutrition')}>Ver las comidas</Button>
      </Card>

      <Card title="Músculos menos trabajados">
        <p className="text-small text-muted">Todavía no se calculan. Saldrán aquí a partir de las series que marques.</p>
      </Card>

      {showSettings && <SettingsSheet settings={settings} onClose={() => setShowSettings(false)} />}
    </div>
  );
}
