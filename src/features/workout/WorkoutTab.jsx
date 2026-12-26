import { useEffect, useState } from 'react';
import Button, { IconButton } from '../../shared/ui/Button';
import { ChevronIcon, ListIcon } from '../../shared/ui/icons';
import ExerciseProgress from '../progress/ExerciseProgress';
import { getProgress } from '../progress/progress';
import ExerciseDetail from './ExerciseDetail';
import { preloadImages } from './ExerciseImage';
import ExerciseScreen from './ExerciseScreen';
import RestScreen from './RestScreen';
import { useRestTimer } from './useRestTimer';
import WorkoutList from './WorkoutList';
import { formatWeights, isFinished, planSets, toStoredSets } from './workoutLog';

const PRELOAD_DELAY = 1500;

export default function WorkoutTab({ daily, workout, routine, notes, settings, goTo }) {
  const [sheet, setSheet] = useState(null); // null | 'list' | 'detail' | 'progress'
  const timer = useRestTimer(settings.sound);

  const day = routine.days.find(d => d.id === (daily.activeDay ?? workout.suggestedDay)) ?? routine.days[0];
  const storedSets = workout.getTodaySets(day.id);
  const items = day.exercises.map(base => {
    const isSwapped = Boolean(base.alternative) && daily.swaps.includes(base.id);
    const exercise = isSwapped ? base.alternative : base;
    const lastSets = workout.getLastSets(exercise.id);
    return {
      base, exercise, lastSets,
      swapTo: isSwapped ? base : base.alternative,
      sets: planSets(exercise, storedSets[exercise.id], workout.getProposedSets(exercise)),
    };
  });

  const isPending = (item) => !isFinished(storedSets[item.exercise.id]);
  const chosen = items.findIndex(item => item.exercise.id === daily.exerciseIds[day.id]);
  const index = chosen !== -1 ? chosen : items.findIndex(isPending);
  const current = items[index];
  // Lo siguiente es lo primero sin terminar, siguiendo el orden y volviendo al principio.
  const next = current && [...items.slice(index + 1), ...items.slice(0, index)].find(isPending);

  const progress = current && getProgress(current.exercise.id, workout.sessions);

  useEffect(() => {
    const wait = setTimeout(() => preloadImages(day.exercises), PRELOAD_DELAY);
    return () => clearTimeout(wait);
  }, [day]);

  const goToExercise = (id) => {
    daily.setExercise(day.id, id);
    window.scrollTo(0, 0);
  };
  const saveSets = (sets) => workout.updateSets(day.id, current.exercise.id, toStoredSets(sets));

  function handleSetDone(sets) {
    saveSets(sets);
    const isExerciseDone = sets.every(s => s.done);
    if (isExerciseDone) goToExercise(next?.exercise.id ?? null);
    if (!isExerciseDone || next) timer.start(settings.rest);
  }

  if ((timer.isResting || timer.isOver) && current) {
    const set = current.sets.findIndex(s => !s.done);
    const isNew = set === 0;
    return (
      <RestScreen
        timer={timer}
        title={isNew ? `Ahora toca: ${current.exercise.name}` : `Ahora toca la serie ${set + 1} de ${current.sets.length}`}
        detail={formatWeights(current.exercise, current.sets[Math.max(set, 0)].weights)}
      />
    );
  }

  return (
    <div className="flex min-h-screen-area flex-col px-5 pt-2">
      <header className="flex items-center justify-between gap-3 pb-2">
        <button type="button" onClick={() => setSheet('list')} className="flex min-h-11 items-center gap-1 font-display text-title">
          {day.name} <ChevronIcon size={20} />
        </button>
        <span className="flex items-center gap-3 text-small font-semibold text-muted">
          {current && `${index + 1} de ${items.length}`}
          <IconButton label="Ver todos los ejercicios" icon={ListIcon} onClick={() => setSheet('list')} />
        </span>
      </header>

      {current ? (
        <ExerciseScreen
          key={current.exercise.id}
          {...current}
          next={next?.exercise}
          note={notes.get(`ex_${current.exercise.id}`)}
          onChangeSets={saveSets}
          onSetDone={handleSetDone}
          onResumeRest={timer.resume}
          onNext={() => goToExercise(next?.exercise.id ?? null)}
          onShowDetail={() => setSheet('detail')}
        />
      ) : items.length === 0 ? (
        <div className="my-auto grid gap-4 py-10">
          <h1 className="font-display text-hero">{day.name} no tiene ejercicios</h1>
          <Button variant="primary" size="lg" onClick={() => goTo('routine')}>Editar rutina</Button>
        </div>
      ) : (
        <div className="my-auto grid gap-4 py-10">
          <h1 className="font-display text-figure">{day.name}: hecho</h1>
          <p className="text-body text-muted">
            {items.length} ejercicios y {items.reduce((sum, { sets }) => sum + sets.length, 0)} series.
          </p>
          {day.id !== 'pierna' && (
            <Button size="lg" onClick={() => daily.setActiveDay('pierna')}>Seguir con {routine.days.find(d => d.id === 'pierna').name}</Button>
          )}
          <Button variant="primary" size="lg" onClick={() => goTo('today')}>Volver a Hoy</Button>
        </div>
      )}

      {sheet === 'list' && (
        <WorkoutList
          days={routine.days}
          dayId={day.id}
          items={items}
          currentId={current?.exercise.id}
          storedSets={storedSets}
          onChangeDay={daily.setActiveDay}
          onSelect={(id) => { goToExercise(id); setSheet(null); }}
          onReset={() => { workout.resetToday(day.id); daily.setExercise(day.id, null); timer.stop(); }}
          onEdit={() => goTo('routine')}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === 'detail' && current && (
        <ExerciseDetail
          exercise={current.exercise}
          swapTo={current.swapTo}
          sets={current.sets}
          note={notes.get(`ex_${current.exercise.id}`)}
          onChangeSets={saveSets}
          onChangeNote={(text) => notes.update(`ex_${current.exercise.id}`, text)}
          onShowProgress={progress && (() => setSheet('progress'))}
          onSwap={() => { daily.toggleSwap(current.base.id); goToExercise(current.swapTo.id); setSheet(null); }}
          onClose={() => setSheet(null)}
        />
      )}
      {sheet === 'progress' && progress && <ExerciseProgress progress={progress} onClose={() => setSheet(null)} />}
    </div>
  );
}
