import Button from '../../shared/ui/Button';
import ScreenHeader from '../../shared/ui/ScreenHeader';
import { meals, claves, MACROS_TRAIN, MACROS_REST } from './data/meals';
import DayToggle from './DayToggle';
import MacroSummary from './MacroSummary';
import MealCard from './MealCard';
import SnackGrid from './SnackGrid';

export default function NutritionTab({ daily, notes }) {
  const { isTraining, openCards } = daily;

  return (
    <div>
      <ScreenHeader
        title="Entrenamiento personalizado"
        titleClassName="text-[28px]"
        gradient="linear-gradient(135deg, var(--text) 40%, var(--gold) 100%)"
        lineColor="var(--border-gold)"
      >
        <div className="flex gap-2 mt-3 flex-wrap animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {['77 kg', 'Prot 2.2 g/kg', '4–5 días/sem'].map(t => (
            <span
              key={t}
              className="font-mono text-[10px] font-medium px-2.5 py-1 rounded-full border"
              style={{ color: 'var(--text2)', background: 'var(--gold-glow)', borderColor: 'var(--border)' }}
            >
              {t}
            </span>
          ))}
          <span
            className="font-mono text-[10px] font-medium px-2.5 py-1 rounded-full border"
            style={{ color: 'var(--carb)', background: 'var(--carb-bg)', borderColor: 'rgba(96,165,250,0.12)' }}
          >
            💧 3 L/día
          </span>
        </div>
      </ScreenHeader>

      <DayToggle isTraining={isTraining} setIsTraining={daily.setIsTraining} />
      <MacroSummary macros={isTraining ? MACROS_TRAIN : MACROS_REST} />

      <div className="px-3 flex flex-col gap-2.5">
        {meals.map((meal, i) => {
          const shared = {
            meal,
            isTraining,
            isOpen: openCards.includes(meal.id),
            onToggle: () => daily.toggleCard(meal.id),
            note: notes.get(`meal_${meal.id}`),
            onNoteChange: (text) => notes.update(`meal_${meal.id}`, text),
          };
          return meal.isSnack
            ? <SnackGrid key={meal.id} {...shared} selectedSnacks={daily.selectedSnacks} onToggleSnack={daily.toggleSnack} />
            : <MealCard key={meal.id} {...shared} index={i} />;
        })}
      </div>

      {/* Claves */}
      <div className="px-3 mt-5">
        <div
          className="rounded-2xl border p-5 relative"
          style={{ background: 'var(--card)', borderColor: 'var(--border)' }}
        >
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, var(--gold), transparent)', opacity: 0.3 }}
          />
          <h3
            className="font-mono text-[10px] font-bold tracking-[4px] uppercase mb-4"
            style={{ color: 'var(--gold)' }}
          >
            📌 Claves
          </h3>
          {claves.map(c => (
            <div key={c.n} className="flex gap-2.5 py-2 border-b last:border-b-0" style={{ borderColor: 'var(--border)' }}>
              <span className="font-mono text-[11px] font-bold w-4 shrink-0" style={{ color: 'var(--gold)' }}>
                {c.n}
              </span>
              <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text2)' }}>
                <strong className="font-semibold" style={{ color: 'var(--text)' }}>{c.text}</strong>
                {' '}{c.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center pt-6 pb-4 mx-5 mt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <p className="font-mono text-[9px] tracking-wider" style={{ color: 'var(--text3)' }}>
          Plan personalizado · <span style={{ color: 'var(--gold)', fontWeight: 600 }}>Robin M. Ober</span>
        </p>
        <p className="font-mono text-[9px] tracking-wider mt-1" style={{ color: 'var(--text3)' }}>
          Basado en analítica Marzo 2026 · Agave máx 1 cdta/día
        </p>
        <Button variant="pill" className="mt-2" onClick={daily.resetNutrition}>
          RESETEAR DÍA
        </Button>
      </div>
    </div>
  );
}
