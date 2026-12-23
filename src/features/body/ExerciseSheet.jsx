import { useMemo } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import { findInRoutine, isInDay } from '../routine/routine';
import ExerciseImage, { ImageCredit } from '../workout/ExerciseImage';
import { EQUIPMENT, STUDIES } from './data/catalog';
import { MUSCLES } from './data/muscles';
import { getExerciseLevels, isOnBack } from './exercises';
import LevelBadge from './LevelBadge';
import BodyModel from './model/BodyModel';

const PRIMARY = { level: 3, label: 'Principal' };
const HELP = { level: 1, label: 'Ayuda' };
const listNames = (ids) => new Intl.ListFormat('es').format(ids.map((id, i) => (i === 0 ? MUSCLES[id] : MUSCLES[id].toLowerCase())));

// Ficha de un ejercicio del catálogo. Con `onAdd` (día, id) se puede añadir a la rutina.
export default function ExerciseSheet({ exercise, days, onAdd, onClose }) {
  const { name, equipment, level, why, steps, primary, secondary, back } = exercise;
  const levels = useMemo(() => getExerciseLevels(exercise), [exercise]);
  const place = findInRoutine(days, exercise.id);
  const study = STUDIES[exercise.study];

  return (
    <BottomSheet title={name} onClose={onClose}>
      <ExerciseImage exercise={exercise} className="mx-auto w-45" />
      {exercise.media && <ImageCredit />}

      <p className="mt-3 flex flex-wrap items-center gap-2 text-small text-muted">
        <LevelBadge level={level} />
        {EQUIPMENT[equipment]}
      </p>
      <p className="mt-2 text-body">{why}</p>
      {place && (
        <p className="mt-2 text-small text-muted">
          {place.isAlternative ? 'Es una alternativa' : 'Está'} en tu rutina, en {new Intl.ListFormat('es').format(place.days)}.
        </p>
      )}
      {back && <p className="mt-3 rounded-card bg-surface p-4 text-small font-semibold">Carga la espalda baja. Si tienes una lesión, pregunta antes a tu fisio.</p>}

      {onAdd && (
        <div role="group" aria-label="Añadir a la rutina" className="mt-4 grid gap-2">
          {days.filter(day => !isInDay(day, exercise.id)).map(day => (
            <Button key={day.id} variant="outline" onClick={() => onAdd(day.id, exercise.id)}>Añadir a {day.name}</Button>
          ))}
        </div>
      )}

      <Section title="Cómo se hace">
        <ol className="grid gap-3">
          {steps.map((step, i) => (
            <li key={step} className="flex gap-3 text-body">
              <span className="font-display text-title text-accent-text">{i + 1}</span>
              <span className="pt-0.5">{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Qué músculos trabaja">
        <BodyModel
          label="Cuerpo en 3D con los músculos de este ejercicio. Debajo están sus nombres."
          levels={levels}
          legend={{ title: 'En el cuerpo', items: secondary.length > 0 ? [PRIMARY, HELP] : [PRIMARY] }}
          startAngle={isOnBack(primary[0]) ? Math.PI : 0}
          className="h-80"
        />
        <dl className="mt-4 grid gap-2 text-body">
          <div><dt className="inline text-muted">Principal: </dt><dd className="inline font-semibold">{listNames(primary)}</dd></div>
          {secondary.length > 0 && <div><dt className="inline text-muted">Ayuda: </dt><dd className="inline">{listNames(secondary)}</dd></div>}
        </dl>
      </Section>

      <Section title="En qué se basa">
        {study ? (
          <p className="text-body">
            {study.text}{' '}
            <a href={study.url} target="_blank" rel="noreferrer" className="inline-block py-2.5 underline">Ver el estudio</a>
          </p>
        ) : (
          <p className="text-small text-muted">Criterio general: cuánto trabaja el músculo, si es estable y si deja subir peso. No hay un estudio enlazado.</p>
        )}
      </Section>
    </BottomSheet>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-6 border-t border-line pt-5">
      <h3 className="mb-3 font-display text-title">{title}</h3>
      {children}
    </section>
  );
}
