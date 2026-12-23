import { useState } from 'react';
import { formatNumber, formatWeights } from '../workout/workoutLog';
import { formatDate } from './format';
import { getChartPoints } from './progress';

const MAX_DOTS = 25; // con más, solo se marca el elegido
const percent = (value) => `${value * 100}%`;

// Peso de la mejor serie de cada día. Al tocar o arrastrar se elige un día; con el
// teclado, las flechas. La lista de debajo da los mismos datos.
export default function WeightChart({ base, points }) {
  const [index, setIndex] = useState(points.length - 1);
  const { dots, min, max } = getChartPoints(points);
  const selected = Math.min(index, points.length - 1);
  const text = `${formatWeights(base, points[selected].weights)}, ${formatDate(points[selected].time)}`;

  function pick(e) {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    setIndex(dots.reduce((near, dot, i) => (Math.abs(dot.x - x) < Math.abs(dots[near].x - x) ? i : near), 0));
  }

  function handleKey(e) {
    const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    setIndex(Math.max(0, Math.min(points.length - 1, selected + step)));
  }

  return (
    <figure>
      <figcaption className="text-small text-muted">
        Primer peso de tu mejor serie, cada día
        <span className="mt-1 block text-body font-semibold text-text">{text}</span>
      </figcaption>
      <div className="mt-4 flex gap-3">
        <div className={`flex h-44 flex-col text-right text-label text-muted ${min === max ? 'justify-center' : '-my-2 h-48! justify-between'}`}>
          <span>{formatNumber(max)} kg</span>
          {min !== max && <span>{formatNumber(min)} kg</span>}
        </div>
        <div
          role="slider" tabIndex={0} aria-label="Día de la gráfica"
          aria-valuemin={1} aria-valuemax={points.length} aria-valuenow={selected + 1} aria-valuetext={text}
          onPointerDown={pick}
          onPointerMove={(e) => (e.pointerType === 'mouse' || e.buttons > 0) && pick(e)}
          onKeyDown={handleKey}
          className="relative h-44 flex-1 touch-pan-y"
        >
          <svg viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full overflow-visible">
            {(min === max ? [0.5] : [0, 1]).map(y => (
              <path key={y} d={`M0 ${y}H1`} stroke="var(--line)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
            <path
              d={`M${dots.map(({ x, y }) => `${x} ${1 - y}`).join('L')}`}
              fill="none" stroke="var(--accent-text)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
            />
          </svg>
          <span className="absolute inset-y-0 w-px bg-muted" style={{ left: percent(dots[selected].x) }} />
          {dots.map(({ x, y }, i) => (i === selected || dots.length <= MAX_DOTS) && (
            <span
              key={points[i].time}
              className={`absolute -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-bg bg-accent-text ${i === selected ? 'z-10 size-4' : 'size-2.5'}`}
              style={{ left: percent(x), bottom: percent(y) }}
            />
          ))}
        </div>
      </div>
      <div className="mt-3 flex justify-between text-label text-muted">
        <span>{formatDate(points[0].time)}</span>
        <span>{formatDate(points.at(-1).time)}</span>
      </div>
    </figure>
  );
}
