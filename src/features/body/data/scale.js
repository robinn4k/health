// Niveles de color del cuerpo según las series de una semana. Para ajustarlos,
// cambia `from` (desde cuántas series) y su texto. Los colores son --level-0…3
// en globals.css.
export const LEVELS = [
  { from: 0, label: '0' },
  { from: 0.5, label: 'Menos de 5' },
  { from: 5, label: '5 a 9,5' },
  { from: 10, label: '10 o más' },
];

// Nivel que corresponde a unas series, con decimales según lo cerca que esté del
// siguiente: así cada serie nueva se nota en el color.
export function getLevel(sets) {
  const level = LEVELS.findLastIndex(({ from }) => sets >= from);
  const next = LEVELS[level + 1];
  if (level === 0 || !next) return level;
  return level + (sets - LEVELS[level].from) / (next.from - LEVELS[level].from);
}
