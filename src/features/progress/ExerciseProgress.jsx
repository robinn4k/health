import { useState } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import { getBase } from '../routine/routine';
import { formatSets } from '../body/muscleLoad';
import { formatNumber, formatWeights } from '../workout/workoutLog';
import { formatChange, formatDate } from './format';
import WeightChart from './WeightChart';

const PAGE = 20;

// Hoja con la gráfica de un ejercicio, la mejor marca y cada día que se hizo.
export default function ExerciseProgress({ progress, onClose }) {
  const [limit, setLimit] = useState(PAGE);
  const { id, name, history, points, best, isAssisted } = progress;
  const base = getBase(id);
  const change = formatChange(progress);
  const days = history.toReversed();

  return (
    <BottomSheet title={name} onClose={onClose}>
      {isAssisted && <p className="mb-4 text-small text-muted">Aquí el peso es la ayuda de la máquina: cuanto menos, mejor.</p>}
      {points.length > 1 && <WeightChart base={base} points={points} />}

      {best && (
        <section className="mt-5 rounded-card bg-surface p-4 first:mt-0">
          <h3 className="text-small text-muted">Tu mejor marca</h3>
          <p className="font-display text-hero">{base.kind === 'added' && best.kg === 0 ? 'Sin lastre' : `${base.kind === 'added' ? '+' : ''}${formatNumber(best.kg)} kg`}</p>
          <p className="mt-1 text-small text-muted">{formatDate(best.time)}</p>
          {change && <p className="mt-3 border-t border-line pt-3 text-small">Tu último día: <span className="font-semibold">{change}</span></p>}
        </section>
      )}
      {base.kind !== 'timed' && points.length < 2 && (
        <p className="mt-4 text-small text-muted">Cuando lo hagas con peso dos días distintos, aquí verás la gráfica.</p>
      )}

      <h3 className="mt-6 font-display text-title">Cada día</h3>
      <ul className="mt-2 rounded-card bg-surface px-4">
        {days.slice(0, limit).map(({ time, sets, weights }) => (
          <li key={time} className="flex justify-between gap-3 border-b border-line last:border-b-0 py-3 text-small">
            <span>
              <span className="block text-body font-semibold">{weights || base.kind === 'timed' ? formatWeights(base, weights ?? []) : 'Sin peso apuntado'}</span>
              <span className="text-muted">{formatSets(sets)}</span>
            </span>
            <span className="shrink-0 text-muted">{formatDate(time)}</span>
          </li>
        ))}
      </ul>
      {days.length > limit && <Button className="mt-3 w-full" onClick={() => setLimit(limit + PAGE)}>Ver más: quedan {days.length - limit}</Button>}
    </BottomSheet>
  );
}
