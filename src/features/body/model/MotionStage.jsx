import { useEffect, useRef, useState } from 'react';
import Button from '../../../shared/ui/Button';
import ErrorBoundary from '../../../shared/ui/ErrorBoundary';
import { useScene } from './useScene';

// Marco de una animación en 3D: descarga, reintento y pausa. Si no se puede
// mostrar, no sale nada: el texto de la ficha dice lo mismo. Con «reducir
// movimiento», empieza en pausa.
//
// load:     importa la escena; siempre la misma función
// name:     qué se carga, para los mensajes («la mandíbula»)
// children: (escena, enMarcha) => lo que se dibuja
export default function MotionStage({ load, name, label, controls, caption, className = 'h-72', children }) {
  const { canRender, scene, hasFailed, retry } = useScene(load);
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isVisible, setIsVisible] = useState(true);
  const frame = useRef(null);

  // Fuera de la pantalla no gasta batería.
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting));
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, [hasFailed]);

  if (!canRender) return null;
  if (hasFailed) {
    return (
      <div className="mt-4 rounded-card bg-surface p-4 text-center text-small text-muted">
        No se ha podido cargar {name} en 3D. La primera vez hace falta conexión.
        <Button variant="outline" className="mx-auto mt-4" onClick={retry}>Reintentar</Button>
      </div>
    );
  }

  return (
    <ErrorBoundary fallback={<></>}>
      <div className="mt-4">
        {controls}
        <div ref={frame} role="img" aria-label={label} className={className}>
          {scene
            ? children(scene, isPlaying && isVisible)
            : <p role="status" className="grid h-full place-items-center text-small text-muted">Cargando {name}…</p>}
        </div>
        <p className="min-h-12 text-small">{caption}</p>
        <Button className="mt-2 w-full" onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? 'Pausar' : 'Reproducir'}</Button>
      </div>
    </ErrorBoundary>
  );
}
