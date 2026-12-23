import { LEVEL_NAMES } from './data/catalog';

const STYLES = {
  3: 'border-accent bg-accent text-on-accent',
  2: 'border-accent-text text-accent-text',
  1: 'border-muted text-muted',
};

// Lo recomendado que es un ejercicio.
export default function LevelBadge({ level }) {
  return <span className={`inline-block rounded-control border-2 px-2 text-label font-semibold ${STYLES[level]}`}>{LEVEL_NAMES[level]}</span>;
}
