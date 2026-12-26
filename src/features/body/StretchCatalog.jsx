import { useEffect, useMemo, useState } from 'react';
import { ChevronIcon } from '../../shared/ui/icons';
import { ExerciseThumb, ImageCredit, preloadImages } from '../workout/ExerciseImage';
import AreaSelect from './AreaSelect';
import { MUSCLES } from './data/muscles';
import { HOLD, STRETCH_LIST } from './data/stretches';
import { getAreaMuscles, getAreaName } from './exercises';
import BodyModel, { COLUMNS } from './model/BodyModel';
import StretchSheet from './StretchSheet';

const count = (n) => `${n} ${n === 1 ? 'estiramiento' : 'estiramientos'}`;
const PRELOAD_DELAY = 3000;

// «Estirar»: toca un músculo y salen sus estiramientos.
export default function StretchCatalog() {
  const [area, setArea] = useState('');
  const [open, setOpen] = useState(null);

  const muscles = useMemo(() => getAreaMuscles(area), [area]);
  const levels = useMemo(() => (area ? Object.fromEntries(muscles.map(id => [id, 3])) : {}), [area, muscles]);
  const found = STRETCH_LIST.filter(stretch => stretch.muscles.some(id => muscles.includes(id)));

  // Se usan en el gimnasio, quizá sin cobertura.
  useEffect(() => {
    const wait = setTimeout(() => preloadImages(STRETCH_LIST), PRELOAD_DELAY);
    return () => clearTimeout(wait);
  }, []);

  return (
    <div className={COLUMNS}>
      <div className="wide:sticky wide:top-4">
        <BodyModel
          label="Cuerpo en 3D para elegir un músculo. También puedes elegirlo en la lista «Músculo»."
          levels={levels}
          selectedId={area}
          onSelect={(id) => setArea(id ?? '')}
        >
          <div className="mt-2 flex min-h-16 items-center rounded-card bg-surface px-4 py-2">
            <p className="text-small text-muted">
              {area
                ? <><span className="block text-body font-semibold text-text">{getAreaName(area)}</span>{count(found.length)}</>
                : 'Toca un músculo para ver cómo estirarlo.'}
            </p>
          </div>
        </BodyModel>
      </div>

      <section aria-label="Estiramientos" className="mt-6 wide:mt-0">
        <AreaSelect value={area} onChange={setArea} />
        <p role="status" className="mt-3 text-small text-muted">{count(found.length)}. {HOLD}</p>

        {found.length === 0 ? (
          <p className="mt-4 text-body">Aún no hay un estiramiento para {getAreaName(area).toLowerCase()}. Pregunta a tu fisio cuál te conviene.</p>
        ) : (
          <>
            <ul className="mt-3 rounded-card bg-surface px-4">
              {found.map(stretch => (
                <li key={stretch.id} className="border-b border-line last:border-b-0">
                  <button type="button" onClick={() => setOpen(stretch)} className="flex w-full items-center gap-3 py-3 text-left">
                    <ExerciseThumb exercise={stretch} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body font-semibold">{stretch.name}</span>
                      <span className="mt-1 block text-small text-muted">{MUSCLES[stretch.muscles[0]]} · {stretch.material}</span>
                    </span>
                    <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4"><ImageCredit /></div>
          </>
        )}
      </section>

      {open && <StretchSheet stretch={open} onClose={() => setOpen(null)} />}
    </div>
  );
}
