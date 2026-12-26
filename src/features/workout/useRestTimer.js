import { useEffect, useRef, useState } from 'react';
import { storage } from '../../shared/storage/storage';
import { readRest, resumeRest, skipRest } from './restClock';
import { playRestSound, prepareSound } from './restSound';

const TICK = 250;
const OVER_TIME = 5000; // cuánto se queda en pantalla el aviso de que ha acabado
const MAX_DELAY = 3000; // si la app estaba en segundo plano, ya no se avisa

// Descanso entre series. Guarda la hora de fin, no los segundos que quedan: así
// sigue bien si se bloquea el móvil, se cambia de pestaña o se recarga.
// withSound: si suena al acabar.
export function useRestTimer(withSound) {
  const [rest, setRest] = useState(() => readRest(storage.loadRest(), Date.now()));
  const [now, setNow] = useState(Date.now);
  const [isOver, setIsOver] = useState(false);
  const sound = useRef(withSound);
  useEffect(() => { sound.current = withSound; }, [withSound]);

  function save(next) {
    storage.saveRest(next);
    setNow(Date.now());
    setRest(next);
    setIsOver(false);
  }

  useEffect(() => {
    if (!rest?.endsAt) return;
    let isClosed = false; // acabado o cancelado: que no avise dos veces
    const tick = () => {
      if (isClosed) return;
      if (Date.now() < rest.endsAt) return setNow(Date.now());
      isClosed = true;
      save(null);
      if (Date.now() - rest.endsAt > MAX_DELAY) return;
      setIsOver(true);
      if (sound.current) playRestSound();
    };
    const timer = setInterval(tick, TICK);
    const end = setTimeout(tick, rest.endsAt - Date.now()); // justo al llegar a cero
    document.addEventListener('visibilitychange', tick);

    // Que no se apague la pantalla mientras descansas, si el navegador lo permite.
    let lock;
    navigator.wakeLock?.request('screen').then(l => {
      lock = l;
      if (isClosed) l.release();
    }, () => {});

    return () => {
      isClosed = true;
      clearInterval(timer);
      clearTimeout(end);
      document.removeEventListener('visibilitychange', tick);
      lock?.release();
    };
  }, [rest]);

  useEffect(() => {
    if (!isOver) return;
    const wait = setTimeout(() => setIsOver(false), OVER_TIME);
    return () => clearTimeout(wait);
  }, [isOver]);

  const left = rest?.endsAt ? rest.endsAt - now : 0;
  return {
    isResting: left > 0,
    isOver,
    endsAt: rest?.endsAt,
    total: rest?.total,
    // Se llama desde un toque: es cuando Safari deja preparar el sonido.
    start(seconds) {
      if (withSound) prepareSound();
      save({ endsAt: Date.now() + seconds * 1000, total: seconds * 1000 });
    },
    extend(seconds) {
      if (withSound) prepareSound();
      save({ endsAt: rest.endsAt + seconds * 1000, total: Math.max(rest.total, left + seconds * 1000) });
    },
    stop: () => save(null),
    skip: () => save(skipRest(rest, Date.now())),
    // Solo si hay uno saltado que se pueda recuperar.
    resume: readRest(rest, Date.now())?.left ? () => {
      if (withSound) prepareSound();
      save(resumeRest(rest, Date.now()));
    } : null,
  };
}
