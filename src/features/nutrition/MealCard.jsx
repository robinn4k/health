import { useState } from 'react';
import Button from '../../shared/ui/Button';
import { Card, Chevron, Collapse, Dot } from '../../shared/ui/Card';
import NoteField from '../../shared/ui/NoteField';
import { GOLD } from '../../shared/ui/palettes';
import MacroChips, { MACRO_COLORS } from './MacroChips';
import RecipeSearch from './RecipeSearch';

const iconBgs = {
  pre: 'linear-gradient(135deg, rgba(96,165,250,0.12), rgba(167,139,250,0.12))',
  post: 'linear-gradient(135deg, rgba(251,113,133,0.12), rgba(249,115,22,0.12))',
  comida: 'linear-gradient(135deg, rgba(74,222,128,0.12), rgba(16,185,129,0.12))',
  cena: 'linear-gradient(135deg, rgba(167,139,250,0.12), rgba(99,102,241,0.12))',
  sleep: 'linear-gradient(135deg, rgba(148,163,184,0.1), rgba(100,116,139,0.1))',
};

export default function MealCard({ meal, isTraining, isOpen, onToggle, note, onNoteChange, index }) {
  const [optIdx, setOptIdx] = useState(0);
  const [showRecipes, setShowRecipes] = useState(false);
  const isDimmed = meal.hideOnRest && !isTraining;

  return (
    <Card
      isOpen={isOpen}
      style={{
        boxShadow: isOpen ? '0 4px 30px rgba(0,0,0,0.3), 0 0 0 1px var(--border-gold)' : 'none',
        opacity: isDimmed ? 0.2 : 1,
        pointerEvents: isDimmed ? 'none' : 'auto',
        transform: isDimmed ? 'scale(0.97)' : 'none',
        filter: isDimmed ? 'grayscale(0.5)' : 'none',
        animationDelay: `${index * 0.05}s`,
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3.5 cursor-pointer select-none"
        onClick={onToggle}
      >
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
            style={{ background: iconBgs[meal.id] || iconBgs.comida }}
          >
            {meal.icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-[15px] font-semibold tracking-tight">{meal.name}</h3>
            <p className="font-mono text-[10.5px] mt-0.5" style={{ color: 'var(--text3)' }}>
              {meal.timing}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {isDimmed && (
            <span className="font-mono text-[8px] font-bold tracking-[2px] px-2 py-0.5 rounded" style={{ color: 'var(--rest)', background: 'var(--rest-bg)' }}>
              DESCANSO
            </span>
          )}
          {note && !isOpen && <Dot />}
          <span
            className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full transition-shadow"
            style={{
              color: 'var(--gold)',
              background: 'var(--gold-dim)',
              boxShadow: isOpen ? '0 0 12px rgba(212,175,55,0.15)' : 'none',
            }}
          >
            ~{meal.kcal}
          </span>
          <Chevron isOpen={isOpen} />
        </div>
      </div>

      {/* Body */}
      <Collapse isOpen={isOpen} maxHeight="1400px">
        <div className="px-4 pb-4">
          {/* Base hint */}
          {meal.base && (
            <div
              className="flex items-center gap-1.5 text-[10.5px] px-3 py-1.5 rounded-lg mb-3.5 font-mono tracking-wide border-l-2"
              style={{ color: 'var(--text2)', background: 'var(--gold-glow)', borderLeftColor: meal.warn ? 'var(--prot)' : 'var(--gold)' }}
            >
              {meal.base}
            </div>
          )}

          {meal.warn && (
            <div
              className="flex items-center gap-1.5 text-[10.5px] px-3 py-1.5 rounded-lg mb-3.5 font-mono tracking-wide border-l-2"
              style={{ color: 'var(--text2)', background: 'rgba(251,113,133,0.04)', borderLeftColor: 'var(--prot)' }}
            >
              ⚠ {meal.warn}
            </div>
          )}

          {/* Option tabs */}
          {meal.options && (
            <>
              <div className="flex gap-1.5 mb-3.5">
                {meal.options.map((opt, i) => (
                  <button
                    key={opt.label}
                    onClick={(e) => { e.stopPropagation(); setOptIdx(i); }}
                    className="flex-1 text-center font-mono text-xs font-semibold py-2 rounded-lg border transition-all duration-200 select-none"
                    style={{
                      background: i === optIdx ? 'var(--gold-dim)' : 'rgba(255,255,255,0.02)',
                      borderColor: i === optIdx ? 'var(--border-gold)' : 'var(--border)',
                      color: i === optIdx ? 'var(--gold)' : 'var(--text3)',
                    }}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Food items */}
              <div className="flex flex-col gap-1.5">
                {meal.options[optIdx].items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 px-2.5 py-2 rounded-lg" style={{ background: 'rgba(255,255,255,0.015)' }}>
                    <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0" style={{ background: MACRO_COLORS[item.type] || 'var(--text3)' }} />
                    <div>
                      <p className="text-[13.5px] font-medium leading-snug">{item.name}</p>
                      <p className="font-mono text-[10.5px] mt-0.5" style={{ color: 'var(--text3)' }}>{item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <Button
            palette={GOLD}
            onClick={() => setShowRecipes(true)}
            className="w-full mt-3 py-2.5 font-semibold flex items-center justify-center gap-2"
          >
            🔍 BUSCAR RECETAS
          </Button>

          <NoteField note={note} onChange={onNoteChange} />
          <MacroChips macros={meal.macros} />
        </div>
      </Collapse>

      {/* Recipe Search Overlay */}
      {showRecipes && (
        <RecipeSearch mealType={meal.id} onClose={() => setShowRecipes(false)} />
      )}
    </Card>
  );
}
