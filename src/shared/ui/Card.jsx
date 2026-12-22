const EASE = 'ease-[cubic-bezier(0.4,0,0.15,1)]';

export function Card({ isOpen, className = '', style, children }) {
  return (
    <div
      className={`rounded-2xl border overflow-hidden transition-all duration-[350ms] ${EASE} ${className}`}
      style={{
        background: isOpen ? 'var(--card-up)' : 'var(--card)',
        borderColor: isOpen ? 'var(--border-gold)' : 'var(--border)',
        boxShadow: isOpen ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Collapse({ isOpen, maxHeight, children }) {
  return (
    <div
      className={`overflow-hidden transition-[max-height] duration-[450ms] ${EASE}`}
      style={{ maxHeight: isOpen ? maxHeight : '0' }}
    >
      {children}
    </div>
  );
}

export function Chevron({ isOpen, color = 'var(--gold)' }) {
  return (
    <span
      className="text-xs transition-transform duration-300"
      style={{ color: isOpen ? color : 'var(--text3)', transform: isOpen ? 'rotate(180deg)' : 'none' }}
    >
      ▾
    </span>
  );
}

export function Dot({ color = 'var(--gold)' }) {
  return <span className="w-2 h-2 rounded-full" style={{ background: color }} />;
}
