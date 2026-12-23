import { useSyncExternalStore } from 'react';

const query = window.matchMedia('(min-width: 1024px)');
const subscribe = (onChange) => {
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
};

// ¿Hay sitio para dos columnas? (ordenador o iPad en horizontal)
export const useIsWide = () => useSyncExternalStore(subscribe, () => query.matches);
