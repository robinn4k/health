# Plan Fitness — Robin M. Ober

PWA de entrenamiento personal. React + Vite + Tailwind CSS.

## Stack
- **React 19** + Vite
- **Tailwind CSS** (tema claro y oscuro, acento rojo)
- **localStorage** para guardar los datos, con copia en JSON y nube opcional
- **Three.js** y **React Three Fiber** para el cuerpo en 3D, solo se descargan en la pestaña Cuerpo
- **PWA** instalable en iPhone 15

## Estructura
```
src/
  app/        — App, navegación inferior y lista de pestañas
  features/
    today/     — inicio: entreno del día, progreso y músculos menos trabajados
    workout/   — rutina, series e historial
    routine/   — editor de la rutina
    settings/  — tema, descanso, copia de datos y cuenta
    progress/  — gráficas y entrenos anteriores
    body/      — catálogo de ejercicios, series por músculo, cuerpo en 3D y estiramientos
  shared/
    ui/        — botones, tarjetas, hoja inferior, iconos…
    hooks/     — estado persistente, estado del día, notas, ajustes
    storage/   — acceso a localStorage y migraciones
  styles/      — colores, tamaños y radios de toda la app
tests/        — tests de migración, historial, series, músculos, rutina, copia y sincronización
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

## Copia de los datos
En Hoy → Ajustes se exporta un JSON con entrenos, notas, rutina y ajustes. Al importar se valida el archivo y se pide confirmación antes de sustituir nada.

## Deploy
Cada push a `main` publica en GitHub Pages, bajo `/health/`, con GitHub Actions.

## Datos personales
- 74 kg · 2300-2700 kcal · Prot 2,4 g/kg
- Entreno mañana · 4-5 días/sem
- Push y Pull en rotación, y pierna y abdomen cualquier día

## Créditos
Imágenes y animaciones de los ejercicios: © [Gym visual](https://gymvisual.com/), tomadas de [exercises-dataset](https://github.com/hasaneyldrm/exercises-dataset). Su uso no queda cubierto por este repositorio.

Otros nombres de los ejercicios, para el buscador: datos de [MoveKit](https://movekit.com), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), seleccionados.

Cuerpo en 3D: adaptado de [Écorché](https://github.com/Charleeh/ecorche), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Basado en BodyParts3D, © The Database Center for Life Science, CC BY 4.0, y Z-Anatomy, de Gauthier Kervyn, CC BY-SA 4.0. El archivo adaptado se comparte con la misma licencia; cambios en [docs/modelo-3d.md](docs/modelo-3d.md).
