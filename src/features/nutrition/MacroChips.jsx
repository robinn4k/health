export const MACRO_COLORS = { carb: 'var(--carb)', prot: 'var(--prot)', fat: 'var(--fat)' };

const ITEMS = [['c', 'C', 'carb'], ['p', 'P', 'prot'], ['g', 'G', 'fat']];

const SIZES = {
  sm: { box: 'py-2.5', text: 'text-[11px]', dot: 'w-1.5 h-1.5' },
  md: { box: 'py-3 flex-wrap', text: 'text-[12px]', dot: 'w-2 h-2' },
};

// Barra con los macros de una comida o receta: { c, p, g } en gramos.
export default function MacroChips({ macros, size = 'sm', children }) {
  const { box, text, dot } = SIZES[size];
  return (
    <div
      className={`flex gap-3 mt-3.5 px-3.5 rounded-xl border ${box}`}
      style={{ background: 'rgba(255,255,255,0.015)', borderColor: 'var(--border)' }}
    >
      {ITEMS.map(([key, letter, type]) => (
        <span key={key} className={`flex items-center gap-1.5 font-mono font-medium ${text}`}>
          <span className={`rounded-sm ${dot}`} style={{ background: MACRO_COLORS[type] }} /> {macros[key]}{letter}
        </span>
      ))}
      {children}
    </div>
  );
}
