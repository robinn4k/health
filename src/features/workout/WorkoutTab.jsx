import Button from '../../shared/ui/Button';
import ScreenHeader from '../../shared/ui/ScreenHeader';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { CYAN, GOLD } from '../../shared/ui/palettes';
import { workoutDays } from './data/workout';
import ExerciseCard from './ExerciseCard';

const PALETTES = { gold: GOLD, cyan: CYAN };

const DAY_OPTIONS = workoutDays.map(d => ({
  value: d.id, label: `DÍA ${d.day} · ${d.name}`, palette: PALETTES[d.color],
}));

export default function WorkoutTab({ daily, workout, notes }) {
  const { activeDay } = daily;
  const day = workoutDays.find(d => d.id === activeDay);
  const palette = PALETTES[day.color];
  const todaySets = workout.getTodaySets(activeDay);

  const completedCount = day.exercises.filter(ex => {
    const sets = todaySets[ex.id];
    return sets && sets.length > 0 && sets.every(s => s.done);
  }).length;

  return (
    <div>
      <ScreenHeader
        eyebrow="Entrenamiento"
        title="Mi Entreno"
        titleClassName="text-[32px] mt-1"
        gradient={`linear-gradient(135deg, var(--text) 60%, ${palette.titleAccent} 140%)`}
        palette={palette}
      />

      <div className="px-5 pb-4">
        <SegmentedToggle options={DAY_OPTIONS} value={activeDay} onChange={daily.setActiveDay} />
      </div>

      {/* Subtitle */}
      <div
        className="mx-5 mb-4 px-4 py-2.5 rounded-xl font-mono text-[11px] font-medium tracking-wide flex items-center gap-2 border"
        style={{ background: palette.glow, color: palette.accent, borderColor: palette.border }}
      >
        <span>{day.subtitle}</span>
        <span className="ml-auto font-bold">
          {completedCount > 0 && (
            <span style={{ color: 'var(--green)' }}>{completedCount}/</span>
          )}
          {day.exercises.length} ejercicios
        </span>
      </div>

      {/* Exercises */}
      <div className="px-3 flex flex-col gap-2">
        {day.exercises.map((ex, i) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            palette={palette}
            index={i}
            sets={todaySets[ex.id]}
            onUpdateSets={(sets) => workout.updateSets(activeDay, ex.id, sets)}
            lastKg={workout.getLastWeight(ex.id)}
            note={notes.get(`ex_${ex.id}`)}
            onNoteChange={(text) => notes.update(`ex_${ex.id}`, text)}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="text-center py-8 px-5">
        <p className="font-mono text-[10px] tracking-wider" style={{ color: 'var(--text3)' }}>
          ¡A entrenar! — <span style={{ color: palette.accent, fontWeight: 600 }}>{day.name}</span>
        </p>
        {Object.keys(todaySets).length > 0 && (
          <Button variant="pill" className="mt-2" onClick={() => workout.resetToday(activeDay)}>
            RESETEAR SESIÓN
          </Button>
        )}
      </div>
    </div>
  );
}
