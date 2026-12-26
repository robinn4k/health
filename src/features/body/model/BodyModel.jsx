import { useMemo, useState } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import Button from '../../../shared/ui/Button';
import ErrorBoundary from '../../../shared/ui/ErrorBoundary';
import { MUSCLES } from '../data/muscles';
import { useScene } from './useScene';

const TOKENS = ['--level-0', '--level-1', '--level-2', '--level-3', '--body-rest', '--body-bone', '--text'];

const loadBody = () => import('./BodyScene');

// Con sitio, el cuerpo a un lado y su lista al otro.
export const COLUMNS = 'wide:grid wide:grid-cols-2 wide:items-start wide:gap-8';

// El cuerpo en 3D. Three.js y el modelo se descargan aquí, no al abrir la app.
// `children` va justo debajo del cuerpo, donde se ve al tocar un músculo.
// Si no se puede mostrar, lo dice: el texto de debajo da la misma información.
//
// levels:     { [músculo]: 0 a 3 }, el color de cada uno; con decimales, uno intermedio; sin nivel, 0
// legend:     { title, items: [{ level, label }], isGradual }
// startAngle: desde dónde se ve al abrir (0 de frente, Math.PI de espaldas)
export default function BodyModel({ label, levels, legend, selectedId, onSelect, startAngle = 0, className = 'h-body', children }) {
  const { canRender, scene, hasFailed, retry } = useScene(loadBody);
  const [turn, setTurn] = useState(null);
  const tokens = useThemeColors(TOKENS);

  const colors = useMemo(() => ({
    muscles: Object.fromEntries(Object.keys(MUSCLES).map(id => [id, mixLevels(tokens, levels[id] ?? 0)])),
    resto: tokens[4],
    hueso: tokens[5],
    outline: tokens[6],
  }), [levels, tokens]);

  const unavailable = <Message>Este móvil no puede mostrar el cuerpo en 3D. Tienes lo mismo en el texto de abajo.</Message>;
  if (!canRender) return <>{unavailable}{children}</>;
  if (hasFailed) {
    return (
      <>
        <Message>
          No se ha podido cargar el cuerpo en 3D. La primera vez hace falta conexión; mientras, tienes el texto de abajo.
          <Button variant="outline" className="mx-auto mt-4" onClick={retry}>Reintentar</Button>
        </Message>
        {children}
      </>
    );
  }

  return (
    <ErrorBoundary fallback={<>{unavailable}{children}</>}>
      <div role="img" aria-label={label} className={className}>
        {scene
          ? <scene.Scene parts={scene.parts} colors={colors} selectedId={selectedId} startAngle={startAngle} turn={turn} onSelect={onSelect} />
          : <p role="status" className="grid h-full place-items-center text-small text-muted">Cargando el cuerpo…</p>}
      </div>
      {children}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Button onClick={() => setTurn({ angle: 0 })}>Frente</Button>
        <Button onClick={() => setTurn({ angle: Math.PI })}>Espalda</Button>
      </div>
      {legend && <Legend {...legend} />}
    </ErrorBoundary>
  );
}

// #RRGGBB entre el color de un nivel y el del siguiente.
function mixLevels(tokens, level) {
  const from = Math.floor(level);
  const part = level - from;
  if (part === 0) return tokens[from];
  const channel = (hex, i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  return `#${[0, 1, 2].map(i => (
    Math.round(channel(tokens[from], i) * (1 - part) + channel(tokens[from + 1], i) * part).toString(16).padStart(2, '0')
  )).join('')}`;
}

const LEVEL_COLORS = ['bg-level-0', 'bg-level-1', 'bg-level-2', 'bg-level-3'];

const GRADUAL_COLORS = ['bg-level-0', 'bg-linear-to-r from-level-1 to-level-2', 'bg-linear-to-r from-level-2 to-level-3', 'bg-level-3'];

function Legend({ title, items, isGradual }) {
  return (
    <div className="mt-4">
      <p className="text-label text-muted">{title}</p>
      <ul className="mt-1 grid grid-cols-4 gap-1">
        {items.map(({ level, label }) => (
          <li key={label} className="text-label">
            <span className={`mb-1 block h-2 rounded-full ${(isGradual ? GRADUAL_COLORS : LEVEL_COLORS)[level]}`} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ children }) {
  return <div className="my-4 rounded-card glass p-4 text-center text-small text-muted">{children}</div>;
}
