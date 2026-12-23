import { useMemo, useRef, useState } from 'react';
import Button from '../../shared/ui/Button';
import { ChevronIcon, SearchIcon } from '../../shared/ui/icons';
import { ExerciseThumb, ImageCredit } from '../workout/ExerciseImage';
import { EQUIPMENT, GROUPS } from './data/catalog';
import { MUSCLES } from './data/muscles';
import ExerciseSheet from './ExerciseSheet';
import { findExercises, getAreaMuscles, getAreaName, groupArea } from './exercises';
import LevelBadge from './LevelBadge';
import BodyModel from './model/BodyModel';

const FIELD = 'min-h-12 w-full appearance-none rounded-control border-2 border-line bg-bg px-3 text-body';
const count = (n) => `${n} ${n === 1 ? 'ejercicio' : 'ejercicios'}`;

// «Ejercicios»: toca un músculo y salen los suyos, de más a menos recomendado.
export default function ExerciseCatalog() {
  const [area, setArea] = useState('');
  const [equipment, setEquipment] = useState('');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(null);
  const results = useRef(null);

  const sections = useMemo(() => findExercises({ area, equipment, query }), [area, equipment, query]);
  const levels = useMemo(() => (area ? Object.fromEntries(getAreaMuscles(area).map(id => [id, 3])) : {}), [area]);
  const total = sections.reduce((sum, section) => sum + section.exercises.length, 0);
  const hasFilters = Boolean(area || equipment || query);

  function clearFilters() {
    setArea('');
    setEquipment('');
    setQuery('');
  }

  return (
    <>
      <BodyModel
        label="Cuerpo en 3D para elegir un músculo. También puedes elegirlo en la lista «Músculo»."
        levels={levels}
        selectedId={area}
        onSelect={(id) => setArea(id ?? '')}
      >
        <div className="mt-2 flex min-h-16 items-center justify-between gap-3 rounded-card bg-surface px-4 py-2">
          {area ? (
            <>
              <span>
                <span className="block text-body font-semibold">{getAreaName(area)}</span>
                <span className="block text-small text-muted">{count(total)}</span>
              </span>
              <Button variant="primary" onClick={() => results.current.scrollIntoView({ block: 'start' })}>Ver ejercicios</Button>
            </>
          ) : (
            <p className="text-small text-muted">Toca un músculo para ver cómo entrenarlo.</p>
          )}
        </div>
      </BodyModel>

      <section ref={results} aria-label="Ejercicios" className="mt-6 scroll-mt-safe-top">
        <div className="grid grid-cols-2 gap-2 pt-2">
          <Select label="Músculo" value={area} onChange={setArea}>
            <option value="">Todos</option>
            {Object.entries(GROUPS).map(([id, group]) => (
              group.muscles.length === 1 ? (
                <option key={id} value={group.muscles[0]}>{group.name}</option>
              ) : (
                <optgroup key={id} label={group.name}>
                  <option value={groupArea(id)}>{group.name}: todo</option>
                  {group.muscles.map(muscle => <option key={muscle} value={muscle}>{MUSCLES[muscle]}</option>)}
                </optgroup>
              )
            ))}
          </Select>
          <Select label="Material" value={equipment} onChange={setEquipment}>
            <option value="">Todo</option>
            {Object.entries(EQUIPMENT).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
          </Select>
          <label className="relative col-span-2 block">
            <span className="mb-1 block text-small text-muted">Buscar por nombre</span>
            <input
              type="search" enterKeyHint="search" autoComplete="off"
              value={query} onChange={(e) => setQuery(e.target.value)}
              className={`${FIELD} pl-11`}
            />
            <span className="pointer-events-none absolute bottom-3.5 left-3 text-muted"><SearchIcon size={20} /></span>
          </label>
        </div>

        <div className="mt-3 flex min-h-11 items-center justify-between gap-3">
          <p role="status" className="text-small text-muted">{count(total)}{total > 1 && ', de más a menos recomendado'}</p>
          {hasFilters && total > 0 && <Button variant="quiet" className="shrink-0 px-0!" onClick={clearFilters}>Quitar filtros</Button>}
        </div>

        {total === 0 && (
          <div className="mt-3">
            <p className="text-body">No hay ningún ejercicio con esos filtros.</p>
            <Button variant="outline" className="mt-3 w-full" onClick={clearFilters}>Quitar filtros</Button>
          </div>
        )}

        {sections.map(({ title, exercises }) => (
          <section key={title} className="mt-4">
            <h2 className="font-display text-title">{title}</h2>
            <ul className="mt-2 border-t border-line">
              {exercises.map(exercise => (
                <li key={exercise.id} className="border-b border-line">
                  <button type="button" onClick={() => setOpen(exercise)} className="flex w-full items-center gap-3 py-3 text-left">
                    <ExerciseThumb exercise={exercise} />
                    <span className="min-w-0 flex-1">
                      <span className="block text-body font-semibold">{exercise.name}</span>
                      <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted">
                        <LevelBadge level={exercise.level} />
                        {EQUIPMENT[exercise.equipment]}{exercise.routine && (exercise.routine.isAlternative ? ' · Alternativa' : ' · En tu rutina')}
                      </span>
                    </span>
                    <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {total > 0 && <div className="mt-4"><ImageCredit /></div>}
      </section>

      {open && <ExerciseSheet exercise={open} onClose={() => setOpen(null)} />}
    </>
  );
}

function Select({ label, value, onChange, children }) {
  return (
    <label className="relative block min-w-0">
      <span className="mb-1 block text-small text-muted">{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${FIELD} truncate pr-9`}>{children}</select>
      <span className="pointer-events-none absolute bottom-3.5 right-3 text-muted"><ChevronIcon size={20} /></span>
    </label>
  );
}
