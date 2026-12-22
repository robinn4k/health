import { useMemo, useSyncExternalStore } from 'react';
import { getTheme, onThemeChange } from '../theme';

// Valores de variables de color de globals.css, para lo que no se pinta con CSS.
// `names` debe ser siempre la misma lista.
export function useThemeColors(names) {
  const theme = useSyncExternalStore(onThemeChange, getTheme);
  return useMemo(() => {
    const styles = getComputedStyle(document.documentElement);
    return names.map(name => styles.getPropertyValue(name).trim());
  }, [names, theme]);
}
