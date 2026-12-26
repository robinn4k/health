// Selector de una opción entre varias. options: [{ value, label }]
export default function SegmentedToggle({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="flex rounded-full bg-fill p-0.5">
      {options.map(option => (
        <button
          key={String(option.value)}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={`flex-1 min-h-11 px-1 rounded-full text-small ${
            option.value === value ? 'bg-thumb font-semibold shadow-sm' : ''
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
