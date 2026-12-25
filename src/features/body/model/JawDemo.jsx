import { useEffect, useMemo, useRef, useState } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import Button from '../../../shared/ui/Button';
import ErrorBoundary from '../../../shared/ui/ErrorBoundary';
import SegmentedToggle from '../../../shared/ui/SegmentedToggle';
import { JAW_MOVES } from './jaw';
import { useScene } from './useScene';

const TOKENS = ['--head-bone', '--head-teeth', '--level-1', '--level-3', '--text'];
const OPTIONS = Object.entries(JAW_MOVES).map(([value, { label }]) => ({ value, label }));
const loadJaw = () => import('./JawScene');

// La mandíbula en 3D. Si no se puede mostrar, no sale nada: los pasos de debajo
// dicen lo mismo. Con «reducir movimiento», empieza en pausa.
export default function JawDemo() {
  const { canRender, scene, hasFailed, retry } = useScene(loadJaw);
  const [move, setMove] = useState('soltar');
  const [isPlaying, setIsPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [isVisible, setIsVisible] = useState(true);
  const frame = useRef(null);
  const tokens = useThemeColors(TOKENS);
  const colors = useMemo(() => {
    const [bone, teeth, relaxed, tense, finger] = tokens;
    return { bone, teeth, relaxed, tense, finger };
  }, [tokens]);

  // Fuera de la pantalla no gasta batería.
  useEffect(() => {
    if (!frame.current) return;
    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting));
    observer.observe(frame.current);
    return () => observer.disconnect();
  }, []);

  if (!canRender) return null;
  if (hasFailed) {
    return (
      <div className="mt-4 rounded-card bg-surface p-4 text-center text-small text-muted">
        No se ha podido cargar la mandíbula en 3D. La primera vez hace falta conexión.
        <Button variant="outline" className="mx-auto mt-4" onClick={retry}>Reintentar</Button>
      </div>
    );
  }

  return (
    <ErrorBoundary fallback={null}>
      <div className="mt-4">
        <SegmentedToggle label="Movimiento en 3D" options={OPTIONS} value={move} onChange={setMove} />
        <div ref={frame} role="img" aria-label={`Mandíbula en 3D. ${JAW_MOVES[move].text}`} className="h-72">
          {scene
            ? <scene.Scene parts={scene.parts} colors={colors} move={move} isPlaying={isPlaying && isVisible} />
            : <p role="status" className="grid h-full place-items-center text-small text-muted">Cargando la mandíbula…</p>}
        </div>
        <p className="min-h-12 text-small">{JAW_MOVES[move].text}</p>
        <Button className="mt-2 w-full" onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? 'Pausar' : 'Reproducir'}</Button>
      </div>
    </ErrorBoundary>
  );
}
