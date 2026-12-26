// Selector de una opción entre varias. options: [{ value, label }]
export default function SegmentedToggle({ label, options, value, onChange }) {
  const index = options.findIndex(o => o.value === value);
  return (
    <div role="group" aria-label={label} className="rounded-full bg-fill p-0.5 glass-rim">
      <div className="relative flex">
      {index !== -1 && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 rounded-full bg-thumb glass-rim transition-transform duration-400 ease-liquid"
          style={{ width: `${100 / options.length}%`, transform: `translateX(${index * 100}%)` }}
        />
      )}
        {options.map(option => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`relative min-w-0 flex-1 min-h-11 px-1 rounded-full text-small ${
            option.value === value ? 'font-semibold' : ''
          }`}
        >
          {option.label}
        </button>
      ))}
      </div>
    </div>
  );
}
