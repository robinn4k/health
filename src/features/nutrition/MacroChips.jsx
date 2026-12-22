export const MACRO_DOTS = { carb: 'bg-carb', prot: 'bg-prot', fat: 'bg-fat' };

const ITEMS = [['c', 'carbohidratos', 'carb'], ['p', 'proteína', 'prot'], ['g', 'grasas', 'fat']];

// Macros de una comida o receta: { c, p, g } en gramos.
export default function MacroChips({ macros }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-small">
      {ITEMS.map(([key, label, type]) => (
        <li key={key} className="flex items-center gap-1.5">
          <span className={`size-2 rounded-full ${MACRO_DOTS[type]}`} />
          {macros[key]} g {label}
        </li>
      ))}
    </ul>
  );
}
