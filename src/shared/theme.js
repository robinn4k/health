const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set();
let current = 'auto';

function apply() {
  const isDark = current === 'dark' || (current === 'auto' && systemDark.matches);
  const root = document.documentElement;
  root.dataset.theme = isDark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--edge').trim();
  listeners.forEach(fn => fn());
}

systemDark.addEventListener('change', apply);

// theme: 'auto' (el del móvil), 'light' o 'dark'.
export function setTheme(theme) {
  current = theme;
  apply();
}

// El tema que se ve: 'light' o 'dark'.
export const getTheme = () => document.documentElement.dataset.theme;

export function onThemeChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
