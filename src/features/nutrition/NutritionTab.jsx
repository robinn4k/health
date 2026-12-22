import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { Card } from '../../shared/ui/Card';
import Confirm from '../../shared/ui/Confirm';
import { claves, MACROS_REST, MACROS_TRAIN, meals } from './data/meals';
import DayToggle from './DayToggle';
import MacroSummary from './MacroSummary';
import MealCard from './MealCard';

const WEIGHT = 74; // kg
const PROTEIN_PER_KG = (MACROS_TRAIN.prot / WEIGHT).toLocaleString('es-ES', { maximumFractionDigits: 1 });

export default function NutritionTab({ daily, notes }) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <div className="px-5 pt-4 pb-6">
      <h1 className="font-display text-hero mb-4">Comida</h1>
      <DayToggle isTraining={daily.isTraining} setIsTraining={daily.setIsTraining} />
      <MacroSummary macros={daily.isTraining ? MACROS_TRAIN : MACROS_REST} />
      <p className="text-small text-muted mt-4">
        Para {WEIGHT} kg, {PROTEIN_PER_KG} g de proteína por kg y 4–5 días de entreno. Agua: 3 litros al día.
      </p>

      <div className="mt-4 border-t border-line">
        {meals.map(meal => <MealCard key={meal.id} meal={meal} daily={daily} notes={notes} />)}
      </div>

      <Card title="Claves" className="mt-6">
        <ul className="grid gap-3">
          {claves.map(c => (
            <li key={c.n} className="text-small">
              <strong className="font-semibold">{c.text}</strong> <span className="text-muted">{c.detail}</span>
            </li>
          ))}
        </ul>
      </Card>

      <p className="text-label text-muted mt-6">
        Plan personalizado de Robin M. Ober. Basado en la analítica de marzo de 2026. Agave: máximo 1 cucharadita al día.
      </p>
      <Button variant="quiet" className="mx-auto mt-2" onClick={() => setIsConfirming(true)}>Reiniciar el día</Button>

      {isConfirming && (
        <Confirm
          title="¿Reiniciar el día?"
          text="Se desmarcan los snacks y vuelve a ser día de entreno. Tus notas y entrenos no cambian."
          action="Reiniciar"
          onConfirm={daily.resetNutrition}
          onClose={() => setIsConfirming(false)}
        />
      )}
    </div>
  );
}
