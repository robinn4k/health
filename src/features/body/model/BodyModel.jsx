import { useEffect, useMemo, useState } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import Button from '../../../shared/ui/Button';
import ErrorBoundary from '../../../shared/ui/ErrorBoundary';
import { getLevel, LEVELS } from '../data/scale';

const TOKENS = ['--level-0', '--level-1', '--level-2', '--level-3', '--body-rest', '--body-bone', '--text'];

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
// Si no se puede mostrar, lo dice: la lista de la pestaña da la misma información.
export default function BodyModel({ muscles, selectedId, onSelect, children }) {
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
    muscles: Object.fromEntries(muscles.map(({ id, sets }) => [id, tokens[getLevel(sets)]])),
    resto: tokens[4],
    hueso: tokens[5],
    outline: tokens[6],
  }), [muscles, tokens]);

  const unavailable = <Message>Este móvil no puede mostrar el cuerpo en 3D. Tienes lo mismo en la lista de abajo.</Message>;
  if (!canRender) return <>{unavailable}{children}</>;
  if (hasFailed) {
    return (
      <>
        <Message>
          No se ha podido cargar el cuerpo en 3D. La primera vez hace falta conexión; mientras, tienes la lista de abajo.
          <Button variant="outline" className="mx-auto mt-4" onClick={() => setHasFailed(false)}>Reintentar</Button>
        </Message>
        {children}
      </>
    );
  }

  return (
    <ErrorBoundary fallback={<>{unavailable}{children}</>}>
      <div role="img" aria-label="Cuerpo en 3D con los músculos coloreados según sus series. La lista de abajo da los mismos datos." className="h-body">
        {scene
          ? <scene.Scene parts={scene.parts} colors={colors} selectedId={selectedId} turn={turn} onSelect={onSelect} />
          : <p role="status" className="grid h-full place-items-center text-small text-muted">Cargando el cuerpo…</p>}
      </div>
      {children}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <Button onClick={() => setTurn({ angle: 0 })}>Frente</Button>
        <Button onClick={() => setTurn({ angle: Math.PI })}>Espalda</Button>
      </div>
      <Legend />
    </ErrorBoundary>
  );
}

const LEVEL_COLORS = ['bg-level-0', 'bg-level-1', 'bg-level-2', 'bg-level-3'];

function Legend() {
  return (
    <div className="mt-4">
      <p className="text-label text-muted">Series en una semana</p>
      <ul className="mt-1 grid grid-cols-4 gap-1">
        {LEVELS.map(({ label }, i) => (
          <li key={label} className="text-label">
            <span className={`mb-1 block h-2 rounded-full ${LEVEL_COLORS[i]}`} />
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
