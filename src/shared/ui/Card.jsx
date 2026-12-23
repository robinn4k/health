export function Card({ title, className = '', children }) {
  return (
    <section className={`rounded-card bg-surface p-4 ${className}`}>
      {title && <h2 className="font-display text-title mb-3">{title}</h2>}
      {children}
    </section>
  );
}
