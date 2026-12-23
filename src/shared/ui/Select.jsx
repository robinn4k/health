import { ChevronIcon } from './icons';

// Lista desplegable con su nombre encima. children: <option>
export default function Select({ label, value, onChange, children }) {
  return (
    <label className="relative block min-w-0">
      <span className="mb-1 block text-small text-muted">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-12 w-full appearance-none truncate rounded-control border-2 border-line bg-bg pl-3 pr-9 text-body"
      >
        {children}
      </select>
      <span className="pointer-events-none absolute bottom-3.5 right-3 text-muted"><ChevronIcon size={20} /></span>
    </label>
  );
}
