import { useEffect, useState } from 'react';

function hasWebGL() {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    gl?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(gl);
  } catch {
    return false;
  }
}

// Descarga una escena 3D al usarla, no al abrir la app. `load` importa su
// archivo, que exporta la escena y `loadParts`; debe ser siempre la misma función.
export function useScene(load) {
  const [canRender] = useState(hasWebGL);
  const [scene, setScene] = useState(null); // { Scene, parts }
  const [hasFailed, setHasFailed] = useState(false);

  useEffect(() => {
    if (!canRender || hasFailed) return;
    let isActive = true;
    load()
      .then(async ({ default: Scene, loadParts }) => ({ Scene, parts: await loadParts() }))
      .then(loaded => { if (isActive) setScene(loaded); }, () => { if (isActive) setHasFailed(true); });
    return () => { isActive = false; };
  }, [load, canRender, hasFailed]);

  return { canRender, scene, hasFailed, retry: () => setHasFailed(false) };
}
