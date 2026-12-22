import { useEffect, useMemo, useState } from 'react';
import Button from '../../shared/ui/Button';
import { ChevronIcon } from '../../shared/ui/icons';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { WEEKLY_OPTIONS } from '../../shared/storage/storage';
import { workoutDays } from '../workout/data/workout';
import { preloadImages } from '../workout/ExerciseImage';
import { STRETCHES } from './data/stretches';
import BodyModel from './model/BodyModel';
import { countRoutineSets, formatSets, getMuscleLoad } from './muscleLoad';
import MuscleSheet from './MuscleSheet';

const VIEWS = [
  { value: 'recent', label: 'Últimos 7 días', period: 'en los últimos 7 días' },
  { value: 'routine', label: 'Mi rutina', period: 'por semana en tu rutina' },
];
const TIMES = WEEKLY_OPTIONS.map(value => ({ value, label: String(value) }));
const PRELOAD_DELAY = 3000;

export default function BodyTab({ workout, settings, goTo }) {
  const [view, setView] = useState('recent');
  const [selectedId, setSelectedId] = useState(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const isRecent = view === 'recent';
  const { recentSets } = workout;
  const { weekly } = settings;
  const muscles = useMemo(
    () => getMuscleLoad(isRecent ? recentSets : countRoutineSets(workoutDays, weekly)),
    [isRecent, recentSets, weekly]
  );
  const max = muscles.at(-1).sets;
  const selected = muscles.find(m => m.id === selectedId);

  // Los estiramientos se usan en el gimnasio, quizá sin cobertura.
  useEffect(() => {
    const wait = setTimeout(() => preloadImages(new Set(Object.values(STRETCHES))), PRELOAD_DELAY);
    return () => clearTimeout(wait);
  }, []);

  function openMuscle(id) {
    setSelectedId(id);
    setIsSheetOpen(true);
  }

  return (
    <div className="px-5 pt-4 pb-6">
      <h1 className="font-display text-hero mb-4">Cuerpo</h1>
      <SegmentedToggle label="Qué contar" options={VIEWS} value={view} onChange={setView} />

      <BodyModel muscles={muscles} selectedId={selectedId} onSelect={setSelectedId}>
        <div aria-live="polite" className="mt-2 flex min-h-16 items-center justify-between gap-3 rounded-card bg-surface px-4 py-2">
          {selected ? (
            <>
              <span>
                <span className="block text-body font-semibold">{selected.name}</span>
                <span className="block text-small text-muted">{formatSets(selected.sets)}</span>
              </span>
              <Button variant="primary" onClick={() => setIsSheetOpen(true)}>Ver y estirar</Button>
            </>
          ) : (
            <p className="text-small text-muted">Toca un músculo para ver sus ejercicios y cómo estirarlo.</p>
          )}
        </div>
      </BodyModel>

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
                    value={weekly[day.id]}
                    onChange={(times) => settings.update({ weekly: { ...weekly, [day.id]: times } })}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {isRecent && max === 0 ? (
        <div className="mt-5">
          <p className="text-body">No has marcado ninguna serie en los últimos 7 días.</p>
          <Button variant="outline" className="mt-3 w-full" onClick={() => goTo('workout')}>Ir a Entreno</Button>
        </div>
      ) : (
        <p className="text-small text-muted mt-5">
          De menos a más trabajado{isRecent ? ', solo con las series que has marcado' : ' en una semana, contando también la prensa opcional'}.
        </p>
      )}

      <ul className="mt-3 border-t border-line">
        {muscles.map(({ id, name, sets }) => (
          <li key={id} className="border-b border-line">
            <button type="button" onClick={() => openMuscle(id)} className="flex min-h-14 w-full items-center gap-3 text-left">
              <span className="flex-1 text-body font-semibold">{name}</span>
              <span className="h-2 w-20 rounded-full bg-surface">
                <span className="block h-full rounded-full bg-accent" style={{ width: `${max && (sets / max) * 100}%` }} />
              </span>
              <span className="w-18 text-right text-small font-semibold">{formatSets(sets)}</span>
              <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>
            </button>
          </li>
        ))}
      </ul>

      <p className="text-small text-muted mt-6">
        Mide series, no crecimiento. Cada serie suma 1 al músculo principal y 0,5 a los secundarios; con bajadas de peso sigue siendo una serie.
      </p>
      <p className="text-label text-muted mt-4">
        Modelo 3D adaptado de <Link href="https://github.com/Charleeh/ecorche">Écorché</Link>, <Link href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</Link>.
        Basado en BodyParts3D, © The Database Center for Life Science, CC BY 4.0, y Z-Anatomy, de Gauthier Kervyn, CC BY-SA 4.0.
      </p>

      {isSheetOpen && selected && (
        <MuscleSheet
          muscle={selected}
          period={VIEWS.find(v => v.value === view).period}
          onClose={() => setIsSheetOpen(false)}
        />
      )}
    </div>
  );
}

function Link(props) {
  return <a target="_blank" rel="noreferrer" className="inline-block py-3.5 underline" {...props} />;
}
