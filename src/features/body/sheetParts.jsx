import { MUSCLES } from './data/muscles';

// Piezas comunes de las fichas de ejercicios, estiramientos y zonas.

export const listNames = (ids) => new Intl.ListFormat('es').format(ids.map((id, i) => (i === 0 ? MUSCLES[id] : MUSCLES[id].toLowerCase())));

export function Section({ title, children }) {
  return (
    <section className="mt-6 border-t border-line pt-5">
      <h3 className="mb-3 font-display text-title">{title}</h3>
      {children}
    </section>
  );
}

// steps: textos, o { title, text }
export function Steps({ steps }) {
  return (
    <ol className="grid gap-3">
      {steps.map((step, i) => (
        <li key={step.title ?? step} className="flex gap-3 text-body">
          <span className="font-display text-title text-accent-text">{i + 1}</span>
          <span className="pt-0.5">
            {step.title && <span className="block font-semibold">{step.title}</span>}
            {step.text ?? step}
          </span>
        </li>
      ))}
    </ol>
  );
}
