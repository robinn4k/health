import { useEffect, useMemo, useState } from 'react';
import { storage } from '../../shared/storage/storage';
import { ORIGINAL, resolveRoutine, STARTER } from './routine';

const MAX_UNDO = 50;
const load = () => ({ saved: storage.loadRoutine(), undo: [], lastKey: null });

// La rutina en uso. Solo se guarda al cambiarla, nunca al abrir la app: así un
// dispositivo sin cambios no pisa la de otro.
export function useRoutine() {
  const [state, setState] = useState(load);
  const { saved, undo } = state;
  const days = useMemo(() => resolveRoutine(saved), [saved]);

  useEffect(() => storage.onReplaced(() => setState(load())), []);

  const original = saved?.isStarter ? STARTER : null; // la de partida de esta persona

  function save(next, nextUndo, lastKey) {
    storage.saveRoutine(next);
    setState({ saved: next, undo: nextUndo, lastKey });
  }
  const push = () => [...undo, saved].slice(-MAX_UNDO);

  return {
    days,
    isCustom: saved !== null && JSON.stringify(saved) !== JSON.stringify(original),
    canUndo: undo.length > 0,
    // edit: (rutina) => rutina. Varios cambios seguidos con la misma `key`
    // (pulsar + varias veces) se deshacen de una vez.
    change(edit, key = null) {
      const current = saved ?? ORIGINAL;
      const next = edit(current);
      if (next === current) return;
      save(next, key !== null && key === state.lastKey ? undo : push(), key);
    },
    undo: () => save(undo.at(-1), undo.slice(0, -1), null),
    reset: () => save(original, push(), null),
  };
}
