import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { Disclosure } from '../../shared/ui/Card';
import { SearchIcon } from '../../shared/ui/icons';
import NoteField from '../../shared/ui/NoteField';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import FoodList from './FoodList';
import MacroChips from './MacroChips';
import RecipeSearch from './RecipeSearch';
import SnackGrid from './SnackGrid';

export default function MealCard({ meal, daily, notes }) {
  const [optionIndex, setOptionIndex] = useState(0);
  const [showRecipes, setShowRecipes] = useState(false);
  const isSkipped = meal.hideOnRest && !daily.isTraining;
  const noteKey = `meal_${meal.id}`;
  const note = notes.get(noteKey);

  return (
    <Disclosure
      title={meal.name}
      detail={isSkipped ? 'Hoy no toca: día de descanso' : meal.timing}
      aside={(
        <span className="text-right">
          <span className="block text-body font-semibold">{meal.kcal} kcal</span>
          {note && <span className="block text-label text-muted">Con nota</span>}
        </span>
      )}
      isOpen={!isSkipped && daily.openCards.includes(meal.id)}
      onToggle={() => { if (!isSkipped) daily.toggleCard(meal.id); }}
    >
      <div className="grid gap-4">
        <MacroChips macros={meal.macros} />
        {meal.base && <p className="text-body font-semibold">{meal.base}</p>}
        {meal.warn && <p className="text-small font-semibold text-accent-text">{meal.warn}</p>}

        {meal.isSnack && (
          <SnackGrid isTraining={daily.isTraining} selected={daily.selectedSnacks} onToggle={daily.toggleSnack} />
        )}

        {meal.options && (
          <>
            <SegmentedToggle
              label="Opción"
              options={meal.options.map((option, i) => ({ value: i, label: `Opción ${option.label}` }))}
              value={optionIndex}
              onChange={setOptionIndex}
            />
            <FoodList items={meal.options[optionIndex].items} />
            <Button className="w-full" onClick={() => setShowRecipes(true)}>
              <SearchIcon size={20} /> Buscar recetas
            </Button>
          </>
        )}

        <NoteField note={note} onChange={(text) => notes.update(noteKey, text)} />
      </div>
      {showRecipes && <RecipeSearch mealType={meal.id} title={`Recetas: ${meal.name}`} onClose={() => setShowRecipes(false)} />}
    </Disclosure>
  );
}
