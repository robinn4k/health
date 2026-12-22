// Selector de dos opciones con fondo deslizante.
// options: [{ value, label, palette: { accent, shadow } }, { … }]
export default function SegmentedToggle({ options, value, onChange }) {
  const index = options.findIndex(o => o.value === value);
  const { palette } = options[index];

  return (
    <div
      className="flex rounded-[14px] p-1 relative border"
      style={{ background: 'var(--card)', borderColor: 'var(--border)', boxShadow: '0 2px 20px rgba(0,0,0,0.3)' }}
    >
      <div
        className="absolute top-1 left-1 h-[calc(100%-8px)] rounded-[11px] transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.1,1)]"
        style={{
          width: 'calc(50% - 4px)',
          background: palette.accent,
          transform: `translateX(${index * 100}%)`,
          boxShadow: `0 0 20px ${palette.shadow}`,
        }}
      />
      {options.map(option => (
        <button
          key={String(option.value)}
          onClick={() => onChange(option.value)}
          className="flex-1 text-center py-3 font-mono text-[11px] font-semibold tracking-wider rounded-[11px] relative z-[2] transition-colors duration-300"
          style={{ color: option.value === value ? 'var(--bg)' : 'var(--text3)' }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
