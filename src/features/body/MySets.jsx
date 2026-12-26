import { useEffect, useMemo, useState } from 'react';
import Button from '../../shared/ui/Button';
import { ChevronIcon } from '../../shared/ui/icons';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { WEEKLY_OPTIONS } from '../../shared/storage/storage';
import { preloadImages } from '../workout/ExerciseImage';
import { getLevel, LEVELS } from './data/scale';
import { STRETCH_LIST } from './data/stretches';
import BodyModel, { COLUMNS } from './model/BodyModel';
import { countRoutineSets, formatSets, getMuscleLoad } from './muscleLoad';
import MuscleSheet from './MuscleSheet';

const VIEWS = [
  { value: 'recent', label: 'Últimos 7 días', hint: 'Las series que marcas como hechas en Entreno. Un ejercicio recién añadido se ve en «Mi rutina».', period: 'en los últimos 7 días' },
  { value: 'routine', label: 'Mi rutina', hint: 'Lo que harías en una semana, con los ejercicios que añades.', period: 'por semana en tu rutina' },
];
const LEGEND = { title: 'Series en una semana', items: LEVELS.map(({ label }, level) => ({ level, label })), isGradual: true };
const TIMES = WEEKLY_OPTIONS.map(value => ({ value, label: String(value) }));
const PRELOAD_DELAY = 3000;

// «Mis series»: cuánto has trabajado cada músculo y cómo estirarlo.
export default function MySets({ workout, days, settings, goTo }) {
  const [view, setView] = useState('recent');
  const [selectedId, setSelectedId] = useState(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const isRecent = view === 'recent';
  const { recentSets } = workout;
  const { weekly } = settings;
  const muscles = useMemo(
    () => getMuscleLoad(isRecent ? recentSets : countRoutineSets(days, weekly)),
    [isRecent, recentSets, days, weekly]
  );
  const levels = useMemo(() => Object.fromEntries(muscles.map(({ id, sets }) => [id, getLevel(sets)])), [muscles]);
  const max = muscles.at(-1).sets;
  const selected = muscles.find(m => m.id === selectedId);

  // Los estiramientos se usan en el gimnasio, quizá sin cobertura.
  useEffect(() => {
    const wait = setTimeout(() => preloadImages(STRETCH_LIST), PRELOAD_DELAY);
    return () => clearTimeout(wait);
  }, []);

  function openMuscle(id) {
    setSelectedId(id);
    setIsSheetOpen(true);
  }

  return (
    <>
      <SegmentedToggle label="Qué contar" options={VIEWS} value={view} onChange={setView} />
      <p className="text-small text-muted mt-2">{VIEWS.find(v => v.value === view).hint}</p>

      <div className={COLUMNS}>
        <div className="wide:sticky wide:top-4">
          <BodyModel
            label="Cuerpo en 3D con los músculos coloreados según sus series. La lista de abajo da los mismos datos."
            levels={levels}
            legend={LEGEND}
            selectedId={selectedId}
            onSelect={setSelectedId}
          >
            <div aria-live="polite" className="mt-2 flex min-h-16 items-center justify-between gap-3 rounded-card glass px-4 py-2">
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
        </div>

        <div>

          {!isRecent && (
            <section className="mt-5">
              <h2 className="text-body font-semibold mb-2">Veces por semana</h2>
              <div className="grid gap-2">
                {days.map(day => (
                  <div key={day.id} className="flex items-center gap-3">
                    <span className="w-24 text-body wrap-anywhere">{day.name}</span>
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
              <Button variant="outline" className="mt-4 w-full" onClick={() => goTo('routine')}>Editar rutina</Button>
            </section>
          )}

          {isRecent && max === 0 ? (
            <div className="mt-5">
              <p className="text-body">No has marcado ninguna serie en los últimos 7 días.</p>
              <Button variant="outline" className="mt-3 w-full" onClick={() => goTo('workout')}>Ir a Entreno</Button>
            </div>
          ) : (
            <p className="text-small text-muted mt-5">
              De menos a más trabajado{isRecent ? '' : ' en una semana'}.
            </p>
          )}

          <ul className="mt-3 rounded-card glass px-4">
            {muscles.map(({ id, name, sets }) => (
              <li key={id} className="border-b border-line last:border-b-0">
                <button type="button" onClick={() => openMuscle(id)} className="flex min-h-14 w-full items-center gap-3 text-left">
                  <span className="flex-1 text-body font-semibold">{name}</span>
                  <span className="h-2 w-20 rounded-full bg-fill">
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
        </div>
      </div>

      {isSheetOpen && selected && (
        <MuscleSheet
          muscle={selected}
          period={VIEWS.find(v => v.value === view).period}
          onClose={() => setIsSheetOpen(false)}
        />
      )}
    </>
  );
}
