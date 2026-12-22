import { useEffect, useState } from 'react';

// Estado que se carga antes del primer render y se guarda en cada cambio.
// Cargarlo en un efecto guardaría antes el estado vacío encima de los datos.
export function usePersistentState(load, save) {
  const [value, setValue] = useState(load);
  useEffect(() => save(value), [save, value]);
  return [value, setValue];
}
