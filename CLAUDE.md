# CLAUDE.md — Instrucciones para Claude Code

## Proyecto
PWA de fitness personal (nutrición + entrenamiento). React + Vite + Tailwind CSS.
Optimizada para iPhone 15 con estética dark luxury (negro + dorado).

## Comandos
```bash
npm install
npm run dev
npm test        # node --test, sin dependencias
npm run build
```

## Ruta base y deploy
- La app se publica en `/health/`: `base` en `vite.config.js`, que debe coincidir con el nombre del repo.
- `public/sw.js` y `public/manifest.json` usan rutas relativas y `src/main.jsx` usa `import.meta.env.BASE_URL`. No escribas `/health/` en ningún otro sitio.
- Cada push a `main` publica en GitHub Pages con `.github/workflows/deploy.yml`. No hagas push a `main` sin permiso.
- Si cambias la estrategia de caché, sube `CACHE_NAME` en `public/sw.js`.

## Estructura
- `src/app/` — App, navegación inferior y `tabs.js` (añadir una pestaña = añadirla ahí)
- `src/features/nutrition/` — pantalla de nutrición; `data/meals.js` y `data/recipes.js`
- `src/features/workout/` — pantalla de entreno; `data/workout.js` y `workoutLog.js` (funciones puras)
- `src/features/body/` — pestaña Cuerpo (fases 4 y 5)
- `src/shared/ui/` — Button, Card, ScreenHeader, SegmentedToggle, NoteField, BottomSheet y paletas
- `src/shared/hooks/` — estado persistente, estado del día y notas
- `src/shared/storage/` — único sitio que toca localStorage, con las migraciones
- `src/shared/cloud/` — inicio de sesión con Google y sincronización; `firebase.js` es el único que usa Firebase. Ver `docs/nube.md`
- `src/styles/globals.css` — variables CSS, fuentes, animaciones
- `tests/` — tests de migración, historial y sincronización

## Datos guardados (no romper)
- `workout_log`: `{ "Tue Dec 22 2026_push": { day, exercises: { [id]: [{ kg, reps, done }] } } }`
- `plan_fitness_notes`: claves `ex_<id>` y `meal_<id>`
- `plan_fitness_v1`: estado del día, se reinicia al cambiar la fecha
- `plan_fitness_tab`: última pestaña · `plan_fitness_data_version`: versión del formato
- `plan_fitness_sync`: qué registros están ya en la nube
- El `id` de un ejercicio no se cambia ni se reutiliza. `LEGACY_EXERCISE_IDS` está congelado.
- Para cambiar un formato: migración nueva en `migrations.js` que se pueda repetir sin efecto, con copia previa y tests, y sube `DATA_VERSION`.

## Nube
- El acceso lo limitan las reglas de Firestore (`firestore.rules`), no el código. No escribas el correo autorizado en el repo: es público.
- Sin `VITE_FIREBASE_CONFIG` la app debe seguir funcionando solo en local.

## Estilo
- Fonts: Playfair Display (headers), Outfit (body), JetBrains Mono (datos)
- Colores: Negro #06060A, Dorado #D4AF37, macro colors (carb azul, prot rosa, fat amarillo)
- Push = dorado, Pull = cyan
- localStorage para persistencia diaria con auto-reset

## Testing
La app debe verse perfecta en:
- iPhone 15 (Safari, Chrome)
- Resolución 430px max-width
- Con safe-area-inset para notch
