import { useState } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import { Card, Chevron, Collapse } from '../../shared/ui/Card';
import { recipes, quickTags } from './data/recipes';
import MacroChips, { MACRO_COLORS } from './MacroChips';

const mealNames = {
  pre: 'Pre-Entreno',
  post: 'Post-Entreno',
  comida: 'Comida',
  cena: 'Cena',
  sleep: 'Pre-Sueño',
};

export default function RecipeSearch({ mealType, onClose }) {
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

  function handleTagClick(tag) {
    setQuery(prev => prev === tag ? '' : tag);
  }

  return (
    <BottomSheet eyebrow="Recetas" title={mealNames[mealType] || 'Buscar'} onClose={onClose}>
      {/* Search */}
      <div className="px-5 pb-3 relative">
        <span className="absolute left-8 top-1/2 -translate-y-1/2 text-sm pointer-events-none" style={{ color: 'var(--text3)' }}>
          🔍
        </span>
        <input
          type="text"
          placeholder="Buscar por ingrediente..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="recipe-search-input"
          autoFocus
        />
      </div>

      {/* Quick Tags */}
      <div className="px-5 pb-4 flex flex-wrap gap-2">
        {quickTags.map(tag => (
          <button
            key={tag}
            onClick={() => handleTagClick(tag)}
            className="font-mono text-[11px] font-medium px-3 py-2 rounded-full border transition-all duration-200 min-h-[36px]"
            style={{
              background: query === tag ? 'var(--gold-dim)' : 'transparent',
              borderColor: query === tag ? 'var(--border-gold)' : 'var(--border)',
              color: query === tag ? 'var(--gold)' : 'var(--text3)',
            }}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Results */}
      <div className="px-3 pb-8 flex flex-col gap-2.5">
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-[15px]" style={{ color: 'var(--text3)' }}>
              No se encontraron recetas
            </p>
            <p className="font-mono text-[12px] mt-1" style={{ color: 'var(--text3)' }}>
              Prueba con otro ingrediente
            </p>
          </div>
        )}

        {filtered.map(recipe => {
          const isExpanded = expandedId === recipe.id;
          return (
            <Card key={recipe.id} isOpen={isExpanded}>
              {/* Recipe Header */}
              <div
                className="flex items-center justify-between px-4 py-3.5 cursor-pointer select-none min-h-[52px]"
                onClick={() => setExpandedId(isExpanded ? null : recipe.id)}
              >
                <div className="flex-1 min-w-0 mr-2">
                  <h4 className="text-[14px] font-semibold leading-snug">{recipe.name}</h4>
                  <div className="flex items-center gap-2.5 mt-1.5 flex-wrap">
                    <span className="font-mono text-[11px]" style={{ color: 'var(--text3)' }}>
                      ⏱ {recipe.time}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--carb)' }} />
                      <span style={{ color: 'var(--text3)' }}>{recipe.macros.c}C</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--prot)' }} />
                      <span style={{ color: 'var(--text3)' }}>{recipe.macros.p}P</span>
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px]">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fat)' }} />
                      <span style={{ color: 'var(--text3)' }}>{recipe.macros.g}G</span>
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{ color: 'var(--gold)', background: 'var(--gold-dim)' }}
                  >
                    {recipe.kcal}
                  </span>
                  <Chevron isOpen={isExpanded} />
                </div>
              </div>

              {/* Recipe Body */}
              <Collapse isOpen={isExpanded} maxHeight="800px">
                <div className="px-4 pb-4">
                  {/* Ingredients */}
                  <div className="flex flex-col gap-1.5">
                    {recipe.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-start gap-2.5 px-3 py-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.015)' }}>
                        <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: MACRO_COLORS[ing.type] || 'var(--text3)' }} />
                        <div className="flex-1 flex items-baseline justify-between gap-2">
                          <p className="text-[14px] font-medium leading-snug">{ing.name}</p>
                          <p className="font-mono text-[11px] shrink-0" style={{ color: 'var(--text3)' }}>{ing.qty}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <MacroChips macros={recipe.macros} size="md">
                    <span className="ml-auto font-mono text-[12px] font-bold" style={{ color: 'var(--gold)' }}>
                      {recipe.kcal} kcal
                    </span>
                  </MacroChips>
                </div>
              </Collapse>
            </Card>
          );
        })}

        {/* Count */}
        {filtered.length > 0 && (
          <p className="text-center font-mono text-[11px] py-3" style={{ color: 'var(--text3)' }}>
            {filtered.length} receta{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
    </BottomSheet>
  );
}
