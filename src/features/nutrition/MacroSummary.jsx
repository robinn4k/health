const ITEMS = [
  { key: 'carb', label: 'Carbohidratos', color: 'text-carb' },
  { key: 'prot', label: 'Proteína', color: 'text-prot' },
  { key: 'fat', label: 'Grasas', color: 'text-fat' },
];

export default function MacroSummary({ macros }) {
  return (
    <div className="mt-4">
      <p className="font-display text-figure">
        {macros.kcal.toLocaleString('es-ES', { useGrouping: 'always' })} <span className="text-title">kcal</span>
      </p>
      <dl className="mt-3 grid grid-cols-3 gap-2">
        {ITEMS.map(({ key, label, color }) => (
          <div key={key} className="flex flex-col-reverse">
            <dt className="text-label text-muted">{label}</dt>
            <dd className={`font-display text-title ${color}`}>{macros[key]} g</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
