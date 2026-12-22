import { ChevronIcon } from './icons';

export function Card({ title, className = '', children }) {
  return (
    <section className={`rounded-card bg-surface p-4 ${className}`}>
      {title && <h2 className="font-display text-title mb-3">{title}</h2>}
      {children}
    </section>
  );
}

// Fila que se abre y se cierra.
export function Disclosure({ title, detail, aside, isOpen, onToggle, children }) {
  return (
    <section className="border-b border-line">
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={onToggle}
          className="w-full min-h-16 py-3 flex items-center gap-3 text-left"
        >
          <span className="flex-1 min-w-0">
            <span className="block text-body font-semibold">{title}</span>
            {detail && <span className="block text-small text-muted">{detail}</span>}
          </span>
          {aside}
          <span className={`text-muted transition-transform ${isOpen ? 'rotate-180' : ''}`}><ChevronIcon size={20} /></span>
        </button>
      </h3>
      {isOpen && <div className="pb-5">{children}</div>}
    </section>
  );
}
