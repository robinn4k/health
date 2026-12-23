import { useMemo, useRef, useState } from 'react';
import Button, { IconButton } from '../../shared/ui/Button';
import { CheckIcon, ChevronIcon, PlusIcon, SearchIcon } from '../../shared/ui/icons';
import Select from '../../shared/ui/Select';
import { findInRoutine, isInDay } from '../routine/routine';
import { ExerciseThumb, ImageCredit } from '../workout/ExerciseImage';
import { EQUIPMENT, GROUPS } from './data/catalog';
import { MUSCLES } from './data/muscles';
import ExerciseSheet from './ExerciseSheet';
import { findExercises, getAreaMuscles, getAreaName, groupArea } from './exercises';
import LevelBadge from './LevelBadge';
import BodyModel, { COLUMNS } from './model/BodyModel';

const count = (n) => `${n} ${n === 1 ? 'ejercicio' : 'ejercicios'}`;

const routineText = (place) => {
  if (!place) return '';
  return place.isAlternative ? ' · Alternativa' : ' · En tu rutina';
};

// Un músculo con sus ejercicios, por tramos: son cientos y todos a la vez van lentos.
function Section({ title, exercises, pageSize, renderExercise }) {
  const [limit, setLimit] = useState(pageSize);
  const hidden = exercises.length - limit;

  return (
    <section className="mt-4">
      <h2 className="font-display text-title">{title}</h2>
      <ul className="mt-2 border-t border-line">{exercises.slice(0, limit).map(renderExercise)}</ul>
      {hidden > 0 && (
        <Button className="mt-3 w-full" onClick={() => setLimit(limit + 40)}>
          Ver más: quedan {hidden}<span className="sr-only"> en {title}</span>
        </Button>
      )}
    </section>
  );
}

// «Ejercicios»: toca un músculo y salen los suyos, de más a menos recomendado.
// days: los de la rutina. onAdd(día, id) añade a la rutina. Con `addTo` (un día),
// cada fila lleva un botón para añadirlo ahí. isWide: comparte
// la pantalla con la rutina y solo cabe en dos columnas si es muy ancha.
export default function ExerciseCatalog({ days, onAdd, addTo, isWide = false }) {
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
    <div className={isWide ? 'xl:grid xl:grid-cols-[2fr_3fr] xl:items-start xl:gap-8' : COLUMNS}>
      <div className={isWide ? 'xl:sticky xl:top-4' : 'wide:sticky wide:top-4'}>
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
                <Button variant="primary" className={isWide ? 'xl:hidden' : 'wide:hidden'} onClick={() => results.current.scrollIntoView({ block: 'start' })}>Ver ejercicios</Button>
              </>
            ) : (
              <p className="text-small text-muted">Toca un músculo para ver cómo entrenarlo.</p>
            )}
          </div>
        </BodyModel>
      </div>

      <section ref={results} aria-label="Ejercicios" className={`mt-6 scroll-mt-safe-top ${isWide ? 'xl:mt-0' : 'wide:mt-0'}`}>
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
              className="min-h-12 w-full appearance-none rounded-control border-2 border-line bg-bg pr-3 pl-11 text-body"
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
          <Section
            key={`${title}-${area}-${equipment}-${query}`}
            title={title} exercises={exercises} pageSize={sections.length > 2 ? 8 : 40}
            renderExercise={exercise => (
              <li key={exercise.id} className="flex items-center gap-2 border-b border-line">
                <button type="button" onClick={() => setOpen(exercise)} className="flex min-w-0 flex-1 items-center gap-3 py-3 text-left">
                  <ExerciseThumb exercise={exercise} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-body font-semibold">{exercise.name}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-small text-muted">
                      <LevelBadge level={exercise.level} />
                      {EQUIPMENT[exercise.equipment]}{routineText(findInRoutine(days, exercise.id))}
                    </span>
                  </span>
                  {!addTo && <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>}
                </button>
                {addTo && (isInDay(addTo, exercise.id) ? (
                  <span className="grid size-11 shrink-0 place-items-center text-done">
                    <CheckIcon /><span className="sr-only">Ya está en {addTo.name}</span>
                  </span>
                ) : (
                  <IconButton
                    label={`Añadir ${exercise.name} a ${addTo.name}`} icon={PlusIcon}
                    className="bg-plate text-on-plate" onClick={() => onAdd(addTo.id, exercise.id)}
                  />
                ))}
              </li>
            )}
          />
        ))}
        {total > 0 && <div className="mt-4"><ImageCredit /></div>}
      </section>

      {open && <ExerciseSheet exercise={open} days={days} onAdd={onAdd} onClose={() => setOpen(null)} />}
    </div>
  );
}
