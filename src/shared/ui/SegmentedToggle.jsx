// Selector de una opción entre varias. options: [{ value, label }]
export default function SegmentedToggle({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-control border-2 border-line bg-bg p-0.5">
      {options.map(option => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`flex-1 min-h-11 px-2 rounded-control text-small font-semibold ${
            option.value === value ? 'bg-plate text-on-plate' : 'text-muted'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
