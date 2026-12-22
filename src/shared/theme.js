const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
let current = 'auto';

function apply() {
  const isDark = current === 'dark' || (current === 'auto' && systemDark.matches);
  const root = document.documentElement;
  root.dataset.theme = isDark ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
}

systemDark.addEventListener('change', apply);

// theme: 'auto' (el del móvil), 'light' o 'dark'.
export function setTheme(theme) {
  current = theme;
  apply();
}
