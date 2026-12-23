import { countRoutineSets, formatSets, getMuscleLoad } from '../body/muscleLoad';

// Series por músculo de la rutina en una semana. Cambia con cada edición.
export default function MuscleTotals({ days, weekly }) {
  const muscles = getMuscleLoad(countRoutineSets(days, weekly));
  const max = muscles.at(-1).sets;

  return (
    <section className="mt-8">
      <h2 className="font-display text-title">Series por músculo</h2>
      <p className="mt-1 text-small text-muted">
        En una semana con {days.map(d => `${d.name} ×${weekly[d.id]}`).join(', ')}. Lo cambias en Cuerpo → Mis series.
      </p>
      <ul className="mt-2">
        {muscles.map(({ id, name, sets }) => (
          <li key={id} className="flex min-h-9 items-center gap-3">
            <span className="flex-1 text-small">{name}</span>
            <span className="h-2 w-24 rounded-full bg-surface">
              <span className="block h-full rounded-full bg-accent" style={{ width: `${max && (sets / max) * 100}%` }} />
            </span>
            <span className="w-18 text-right text-small font-semibold">{formatSets(sets)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
