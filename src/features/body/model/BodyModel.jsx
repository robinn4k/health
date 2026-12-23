import { useEffect, useMemo, useState } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import Button from '../../../shared/ui/Button';
import ErrorBoundary from '../../../shared/ui/ErrorBoundary';
import { MUSCLES } from '../data/muscles';

const TOKENS = ['--level-0', '--level-1', '--level-2', '--level-3', '--body-rest', '--body-bone', '--text'];

// Con sitio, el cuerpo a un lado y su lista al otro.
export const COLUMNS = 'wide:grid wide:grid-cols-2 wide:items-start wide:gap-8';

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

// El cuerpo en 3D. Three.js y el modelo se descargan aquí, no al abrir la app.
// `children` va justo debajo del cuerpo, donde se ve al tocar un músculo.
// Si no se puede mostrar, lo dice: el texto de debajo da la misma información.
//
// levels:     { [músculo]: 0 a 3 }, el color de cada uno; sin nivel, 0
// legend:     { title, items: [{ level, label }] }
// startAngle: desde dónde se ve al abrir (0 de frente, Math.PI de espaldas)
export default function BodyModel({ label, levels, legend, selectedId, onSelect, startAngle = 0, className = 'h-body', children }) {
  const [canRender] = useState(hasWebGL);
  const [scene, setScene] = useState(null); // { Scene, parts }
  const [hasFailed, setHasFailed] = useState(false);
  const [turn, setTurn] = useState(null);
  const tokens = useThemeColors(TOKENS);

  useEffect(() => {
    if (!canRender || hasFailed) return;
    let isActive = true;
    import('./BodyScene')
      .then(async ({ default: Scene, loadParts }) => ({ Scene, parts: await loadParts() }))
      .then(loaded => { if (isActive) setScene(loaded); }, () => { if (isActive) setHasFailed(true); });
    return () => { isActive = false; };
  }, [canRender, hasFailed]);

  const colors = useMemo(() => ({
    muscles: Object.fromEntries(Object.keys(MUSCLES).map(id => [id, tokens[levels[id] ?? 0]])),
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
          <Button variant="outline" className="mx-auto mt-4" onClick={() => setHasFailed(false)}>Reintentar</Button>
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

const LEVEL_COLORS = ['bg-level-0', 'bg-level-1', 'bg-level-2', 'bg-level-3'];

function Legend({ title, items }) {
  return (
    <div className="mt-4">
      <p className="text-label text-muted">{title}</p>
      <ul className="mt-1 grid grid-cols-4 gap-1">
        {items.map(({ level, label }) => (
          <li key={label} className="text-label">
            <span className={`mb-1 block h-2 rounded-full ${LEVEL_COLORS[level]}`} />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Message({ children }) {
  return <div className="my-4 rounded-card bg-surface p-4 text-center text-small text-muted">{children}</div>;
}
