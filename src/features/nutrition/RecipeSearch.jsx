import { useState } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import Button from '../../shared/ui/Button';
import { Disclosure } from '../../shared/ui/Card';
import { quickTags, recipes } from './data/recipes';
import FoodList from './FoodList';
import MacroChips from './MacroChips';

export default function RecipeSearch({ mealType, title, onClose }) {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  const filtered = recipes.filter(r => {
    if (!r.mealTypes.includes(mealType)) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase().trim();
    return (
      r.name.toLowerCase().includes(q) ||
      r.tags.some(t => t.includes(q)) ||
      r.ingredients.some(ing => ing.name.toLowerCase().includes(q))
    );
  });

  return (
    <BottomSheet title={title} onClose={onClose}>
      <div className="min-h-[70dvh]">
        <input
          type="search"
          aria-label="Buscar por ingrediente"
          placeholder="Buscar por ingrediente"
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full min-h-12 rounded-control border-2 border-line bg-bg px-4 text-body placeholder:text-muted"
        />
        <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 py-1">
          {quickTags.map(tag => (
            <button
              key={tag}
              type="button"
              aria-pressed={query === tag}
              onClick={() => setQuery(prev => (prev === tag ? '' : tag))}
              className={`min-h-11 shrink-0 rounded-full px-4 text-small font-semibold ${
                query === tag ? 'bg-plate text-on-plate' : 'bg-surface text-text'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-body font-semibold">No hay recetas con «{query.trim()}»</p>
            <Button className="mx-auto mt-4" onClick={() => setQuery('')}>Ver todas</Button>
          </div>
        ) : (
          <>
            <p className="text-small text-muted mt-3">{filtered.length} {filtered.length === 1 ? 'receta' : 'recetas'}</p>
            {filtered.map(recipe => (
              <Disclosure
                key={recipe.id}
                title={recipe.name}
                detail={recipe.time}
                aside={<span className="text-body font-semibold">{recipe.kcal} kcal</span>}
                isOpen={expandedId === recipe.id}
                onToggle={() => setExpandedId(expandedId === recipe.id ? null : recipe.id)}
              >
                <div className="grid gap-4">
                  <MacroChips macros={recipe.macros} />
                  <FoodList items={recipe.ingredients} />
                </div>
              </Disclosure>
            ))}
          </>
        )}
      </div>
    </BottomSheet>
  );
}
