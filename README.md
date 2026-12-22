# Plan Fitness — Robin M. Ober

PWA de nutrición y entrenamiento personal. React + Vite + Tailwind CSS.

## Stack
- **React 19** + Vite
- **Tailwind CSS** (dark theme, gold accent)
- **localStorage** para persistencia diaria
- **PWA** instalable en iPhone 15

## Estructura
```
src/
  app/        — App, navegación inferior y lista de pestañas
  features/
    nutrition/ — comidas, snacks, macros y recetas
    workout/   — rutina, series e historial
    body/      — pestaña Cuerpo (en preparación)
  shared/
    ui/        — botón, tarjeta, cabecera, hoja inferior…
    hooks/     — estado persistente, estado del día, notas
    storage/   — acceso a localStorage y migraciones
  styles/      — variables CSS, fuentes, animaciones
tests/        — tests de migración e historial
```

## Uso
```bash
npm install
npm run dev
npm test
npm run build
```

## Nube
Inicio de sesión con Google y copia de los datos en Firebase, opcional: [docs/nube.md](docs/nube.md).

## Deploy
Cada push a `main` publica en GitHub Pages, bajo `/health/`, con GitHub Actions.

## Datos personales
- 77 kg · 2600-2800 kcal · Prot 2.2g/kg
- Entreno mañana · 4-5 días/sem
- Push & Pull All Around (2 días, rotación)
