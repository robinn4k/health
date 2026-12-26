import { formatWeight } from './workoutLog';

// Diámetro de cada anillo (% del ancho) según cuántos pesos tenga la serie.
const SIZES = [[62], [59, 39], [41, 32, 25], [30, 25, 22, 19]];

// Ancho del grupo para que el anillo grande no pase de --plate-size.
const maxWidth = (size) => `calc(var(--plate-size) * ${100 / size})`;

const fontSize = (text) => (text.length <= 2 ? '44cqw' : text.length === 3 ? '34cqw' : '22cqw');

// El anillo, como los de Actividad: rojo en el peso que se está cambiando.
const Ring = ({ isOn }) => <span className={`absolute inset-0 rounded-full border-[7cqw] ${isOn ? 'border-accent' : 'border-fill'}`} />;

// Los pesos de una serie en anillos, del primero a la última bajada.
export default function Plates({ exercise, weights, selected, onSelect }) {
  if (exercise.kind === 'timed') {
    return (
      <div style={{ maxWidth: 'var(--plate-size)', containerType: 'inline-size' }} className="relative mx-auto grid aspect-square w-[62%] place-content-center place-items-center rounded-full bg-surface">
        <Ring isOn />
        <span className="font-figure text-hero font-bold">{exercise.time}</span>
      </div>
    );
  }

  const sizes = SIZES[weights.length - 1];
  return (
    <div style={{ maxWidth: maxWidth(sizes[0]) }} className="mx-auto flex items-center justify-center gap-[1%]">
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
            className="relative grid aspect-square shrink-0 place-items-center rounded-full bg-surface font-figure font-bold"
          >
            <Ring isOn={i === selected} />
            <span style={{ fontSize: fontSize(text), lineHeight: 1 }}>{text}</span>
          </button>
        );
      })}
    </div>
  );
}

export const PLATE_NAMES = ['Primer peso', 'Segundo peso', 'Tercer peso', 'Cuarto peso'];
