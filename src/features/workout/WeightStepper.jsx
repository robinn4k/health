import { useState } from 'react';
import { MinusIcon, PlusIcon } from '../../shared/ui/icons';
import { formatNumber, parseWeight, stepWeight } from './workoutLog';

// − y + para ajustar, o tocar el número para escribirlo.
// hidesLabel: el nombre queda solo para el lector de pantalla.
export default function WeightStepper({ label, hidesLabel = false, unit, weight, step, onChange }) {
  const [draft, setDraft] = useState(null);

  function handleType(text) {
    setDraft(text);
    const value = parseWeight(text);
    if (value !== null) onChange(value);
  }

  return (
    <div className="grid grid-cols-[72px_1fr_72px] items-center">
      <StepButton label={`Bajar ${formatNumber(step)} kg`} icon={MinusIcon} onClick={() => onChange(stepWeight(weight, -step))} />
      <label className="text-center">
        <span className={hidesLabel ? 'sr-only' : 'block text-small text-muted'}>{label}</span>
        <span className="flex items-baseline justify-center gap-1 text-body">
          <input
            type="text"
            inputMode="decimal"
            value={draft ?? formatNumber(weight)}
            placeholder="0"
            onFocus={e => e.target.select()}
            onChange={e => handleType(e.target.value)}
            onBlur={() => setDraft(null)}
            onKeyDown={e => { if (e.key === 'Enter') e.target.blur(); }}
            className="h-11 w-20 rounded-control font-semibold bg-fill text-center placeholder:text-muted"
          />
          {unit}
        </span>
      </label>
      <StepButton label={`Subir ${formatNumber(step)} kg`} icon={PlusIcon} onClick={() => onChange(stepWeight(weight, step))} />
    </div>
  );
}

function StepButton({ label, icon: Icon, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid h-14 place-items-center rounded-full glass transition-transform duration-300 ease-liquid active:scale-105">
      <Icon size={28} />
    </button>
  );
}
