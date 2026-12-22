import { useEffect, useState } from 'react';
import { storage } from '../../shared/storage/storage';

const TICK = 250;

// Descanso entre series. Guarda la hora de fin, no los segundos que quedan: así
// sigue bien si se bloquea el móvil, se cambia de pestaña o se recarga.
export function useRestTimer() {
  const [rest, setRest] = useState(storage.loadRest);
  const [now, setNow] = useState(Date.now);

  function save(next) {
    storage.saveRest(next);
    setNow(Date.now());
    setRest(next);
  }

  useEffect(() => {
    if (!rest) return;
    const tick = () => {
      if (Date.now() >= rest.endsAt) save(null);
      else setNow(Date.now());
    };
    const timer = setInterval(tick, TICK);
    document.addEventListener('visibilitychange', tick);

    // Que no se apague la pantalla mientras descansas, si el navegador lo permite.
    let lock;
    let isOver = false;
    navigator.wakeLock?.request('screen').then(l => {
      lock = l;
      if (isOver) l.release();
    }, () => {});

    return () => {
      isOver = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
      lock?.release();
    };
  }, [rest]);

  const left = rest ? rest.endsAt - now : 0;
  return {
    isResting: left > 0,
    seconds: Math.ceil(left / 1000),
    progress: rest ? Math.min(1, left / rest.total) : 0,
    start: (seconds) => save({ endsAt: Date.now() + seconds * 1000, total: seconds * 1000 }),
    extend: (seconds) => save({ endsAt: rest.endsAt + seconds * 1000, total: Math.max(rest.total, left + seconds * 1000) }),
    stop: () => save(null),
  };
}
