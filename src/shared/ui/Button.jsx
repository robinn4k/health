const VARIANTS = {
  block: 'rounded-xl border font-mono text-[11px] tracking-wider transition-all duration-200',
  pill: 'font-mono text-[9px] tracking-wider px-4 py-1.5 rounded-full border transition-colors',
};

// Sin `palette` es un botón neutro; con `palette`, toma el color de acento.
export default function Button({ variant = 'block', palette, className = '', onClick, children }) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`${VARIANTS[variant]} ${className}`}
      style={{
        color: palette ? palette.accent : 'var(--text3)',
        borderColor: palette ? palette.border : 'var(--border)',
        background: palette ? palette.glow : 'transparent',
      }}
    >
      {children}
    </button>
  );
}
