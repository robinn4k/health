// Niveles de color del cuerpo según las series de una semana. Para ajustarlos,
// cambia `from` (desde cuántas series) y su texto. Los colores son --level-0…3
// en globals.css.
export const LEVELS = [
  { from: 0, label: '0' },
  { from: 0.5, label: 'Menos de 5' },
  { from: 5, label: '5 a 9,5' },
  { from: 10, label: '10 o más' },
];

// Índice del nivel que corresponde a unas series.
export const getLevel = (sets) => LEVELS.findLastIndex(level => sets >= level.from);
