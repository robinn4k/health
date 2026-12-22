import { MACRO_DOTS } from './MacroChips';

export default function FoodList({ items }) {
  return (
    <ul className="grid gap-3">
      {items.map(item => (
        <li key={item.name} className="flex gap-3">
          <span className={`mt-2 size-2 shrink-0 rounded-full ${MACRO_DOTS[item.type]}`} />
          <span>
            <span className="block text-body">{item.name}</span>
            <span className="block text-small text-muted">{item.qty}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
