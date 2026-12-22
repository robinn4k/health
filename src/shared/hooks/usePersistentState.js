import { useEffect, useState } from 'react';
import { storage } from '../storage/storage';

// Estado que se carga antes del primer render y se guarda en cada cambio.
// Cargarlo en un efecto guardaría antes el estado vacío encima de los datos.
export function usePersistentState(load, save) {
  const [value, setValue] = useState(load);
  useEffect(() => { save(value); }, [save, value]);
  useEffect(() => storage.onReplaced(() => setValue(load())), [load]);
  return [value, setValue];
}
