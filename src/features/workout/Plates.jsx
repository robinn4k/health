import { formatWeight } from './workoutLog';

// Diámetro de cada disco (% del ancho) según cuántos pesos tenga la serie.
const SIZES = [[62], [60, 39], [42, 32, 25], [31, 25, 22, 19]];

// Ancho del grupo para que el disco grande no pase de --plate-size.
const maxWidth = (size) => `calc(var(--plate-size) * ${100 / size})`;

const fontSize = (text) => (text.length <= 2 ? '56cqw' : text.length === 3 ? '46cqw' : '27cqw');

// Los pesos de una serie como discos, del primero a la última bajada.
export default function Plates({ exercise, weights, selected, onSelect }) {
  if (exercise.kind === 'timed') {
    return (
      <div style={{ maxWidth: 'var(--plate-size)' }} className="grid aspect-square w-[62%] mx-auto place-content-center place-items-center rounded-full bg-accent text-on-accent">
        <span className="font-display text-figure">{exercise.time}</span>
      </div>
    );
  }

  const sizes = SIZES[weights.length - 1];
  return (
    <div style={{ maxWidth: maxWidth(sizes[0]) }} className="mx-auto flex items-center justify-center gap-[0.5%]">
      {weights.map((weight, i) => {
        const text = formatWeight(exercise, weight);
        return (
          <button
            key={i}
            type="button"
            aria-pressed={i === selected}
            aria-label={`${PLATE_NAMES[i]}: ${text}`}
            onClick={() => onSelect(i)}
            style={{ width: `${sizes[i]}%`, containerType: 'inline-size' }}
            className={`relative grid aspect-square shrink-0 place-items-center rounded-full font-display ${
              i === 0 ? 'bg-accent text-on-accent' : 'bg-plate text-on-plate'
            }`}
          >
            <span className={`absolute inset-[5%] rounded-full border-current ${i === selected ? 'border-4' : 'border-2 opacity-35'}`} />
            <span style={{ fontSize: fontSize(text), lineHeight: 1 }}>{text}</span>
          </button>
        );
      })}
    </div>
  );
}

export const PLATE_NAMES = ['Primer peso', 'Segundo peso', 'Tercer peso', 'Cuarto peso'];
