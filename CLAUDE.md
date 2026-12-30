# CLAUDE.md — Instrucciones para Claude Code

## Proyecto
PWA de entrenamiento personal. React + Vite + Tailwind CSS.
Optimizada para iPhone 15, con tema claro (rojo sobre blanco) y oscuro (rojo sobre negro).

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
- `npm run build` firma `sw.js` con la versión (`vite.config.js`): así la app abierta detecta que hay una nueva y se recarga sola.
- Si cambias la estrategia de caché, sube `CACHE_NAME` en `public/sw.js`.

## Estructura
- `src/app/` — App, navegación inferior y `tabs.js` (añadir una pestaña = añadirla ahí)
- `src/features/today/` — pantalla de inicio: entreno del día, progreso y músculos menos trabajados
- `src/features/workout/` — pantalla de entreno; `data/workout.js` (rutina original) y `workoutLog.js` (funciones puras)
- `src/features/routine/` — editor de la rutina; `routine.js` (funciones puras: leer la guardada y cambiarla), `plans.js` (planes listos que se ponen con «Usar este plan») y `useRoutine.js`; `useDragSort.js` (ordenar arrastrando). Se abre desde Entreno y Cuerpo, y en el ordenador usa dos columnas
- `src/features/progress/` — Progreso: gráfica por ejercicio y entrenos anteriores (`progress.js`, funciones puras). Se abre desde Hoy y desde las opciones de un ejercicio en Entreno
- `src/features/settings/` — tema, descanso, exportar/importar y cuenta
- `src/features/body/` — pestaña Cuerpo, con cuatro vistas: «Ejercicios» (`ExerciseCatalog.jsx`, `exercises.js`), «Estirar» (`StretchCatalog.jsx`), «Aliviar» (`Relief.jsx`) y «Mis series» (`MySets.jsx`); `muscleLoad.js` (series por músculo, funciones puras) y en `data/`: `muscles.js` (músculos de cada ejercicio), `catalog.js` (los ejercicios, con valoración y estudios), `moreExercises.js` (la ampliación: unos 800, con sus pasos en la misma fila), `steps.js` (cómo se hacen los demás), `aliases.js` (otros nombres, solo para buscar), `scale.js` (umbrales de color) `stretches.js` (estiramientos) y `relief.js` (qué hacer con una zona tensa)
- `src/features/body/model/` — cuerpo en 3D y mandíbula animada (`JawDemo.jsx`; movimientos en `jaw.js`) y estiramientos y ejercicios animados (`MotionDemo.jsx`; esqueleto en `rig.js`, posturas en `stretchMoves.js` y `exerciseMoves.js`, que junta `pushMoves.js`, `pullMoves.js` y `legMoves.js`; material en `props.js` y `equipment.js`; luces y materiales en `studio.js`; un estiramiento nuevo necesita su postura, un ejercicio sin ella sigue con su imagen). Es lo único que usa Three.js y se carga con `import()`: no lo importes desde otro sitio. Ver `docs/modelo-3d.md`
- `src/shared/ui/` — botones, tarjetas, selector, hoja inferior, iconos SVG y pantalla de error
- `src/shared/hooks/` — estado persistente, estado del día, notas y ajustes
- `src/shared/storage/` — único sitio que toca localStorage, con las migraciones y la copia en JSON (`backup.js`)
- `src/shared/cloud/` — inicio de sesión con Google y sincronización; `firebase.js` es el único que usa Firebase. Ver `docs/nube.md`
- `src/styles/globals.css` — único sitio con colores, tamaños de letra y radios
- `public/ejercicios/` — imágenes de los ejercicios (`<id>.gif` y `<id>.jpg`)
- `tests/` — tests de migración, historial, series, músculos, rutina, copia y sincronización

## Datos guardados (no romper)
- `workout_log`: `{ "Tue Dec 22 2026_push": { day, exercises: { [id]: [{ kg, reps, done, drops? }] } } }`. `drops` son las bajadas de peso de la serie; las antiguas no lo tienen
- `plan_fitness_notes`: claves `ex_<id>`. Las `meal_<id>` son de la antigua pantalla de comida: ya no se muestran, pero se conservan
- `plan_fitness_v1`: estado del día, se reinicia al cambiar la fecha
- `plan_fitness_tab`: última pestaña · `plan_fitness_data_version`: versión del formato
- `plan_fitness_routine`: la rutina, solo si se ha cambiado (`shared/storage/routineFormat.js`); sin ella vale la de `workout.js`
- `plan_fitness_settings`: `{ theme, rest, weekly }` · `plan_fitness_rest`: descanso en marcha o saltado
- `plan_fitness_backup_before_import`: lo que había antes de la última importación
- `plan_fitness_sync`: qué registros están ya en la nube y de qué cuenta
- `plan_fitness_account_<uid>`: lo de otra cuenta que ha usado el dispositivo; nunca se mezclan
- El `id` de un ejercicio no se cambia ni se reutiliza. `LEGACY_EXERCISE_IDS` está congelado.
- Para cambiar un formato: migración nueva en `migrations.js` que se pueda repetir sin efecto, con copia previa y tests, y sube `DATA_VERSION`.

## Nube
- El acceso lo limitan las reglas de Firestore (`firestore.rules`), no el código. No escribas ningún correo autorizado en el repo: es público.
- Sin `VITE_FIREBASE_CONFIG` la app debe seguir funcionando solo en local.
- `.env.production` lleva la configuración pública de Firebase: `npm run build` pide iniciar sesión y `npm run dev` no. Para compilar sin nube: `VITE_FIREBASE_CONFIG= npm run build`.

## Rutina
- Quien entra por primera vez recibe `STARTER`: la rutina original sin pesos. Los de `workout.js` son de una sola persona.
- Las pantallas usan `routine.days`, nunca `workoutDays` directamente: la rutina se puede editar.
- Los días son siempre `push`, `pull` y `pierna`; solo cambia el nombre.
- Quitar un ejercicio de la rutina no borra sus pesos ni sus notas.
- En la nube, la rutina lleva el prefijo `v1:` para que las versiones antiguas no la borren. No lo quites.

## Entreno
- Hoy propone Pierna según las veces por semana de «Mis series» (`suggestDay`); la persona siempre puede elegir otro día.
- En los ejercicios asistidos el peso es ayuda: menos es mejor (`progress.js`).
- No se piden ni se muestran repeticiones: cada serie es al fallo o casi. Las antiguas se conservan en los datos.
- El descanso es negro en los dos temas y muestra centésimas (`RestScreen.jsx`); al acabar, rojo y sin sonido. Si se salta, queda en pausa 15 minutos para poder volver.
- La pantalla de un ejercicio cabe entera en Safari (393×695) sin bajar: el anillo del peso se ajusta al alto libre (`--plate-size`).
- Una serie con bajadas de peso (dropset) cuenta como una sola serie.
- Cada serie suma 1 al músculo principal y 0,5 al secundario. Un ejercicio nuevo necesita su fila en `EXERCISE_MUSCLES`; la tabla la aprueba la persona, no la cambies sin preguntar.
- `elevacion-escapular` y `colgado-pasivo` usan la imagen de otro ejercicio con el mismo gesto; la de colgado es un fotograma sin color.
- El catálogo también está aprobado (lo añadido en `moreExercises.js`, pedido en bloque): no añadas ejercicios ni cambies su valoración sin preguntar. Nada de peso muerto ni sus variantes. Los pasos no hablan de repeticiones.
- `aliases.js` son datos de MoveKit (CC BY 4.0): mantén su reconocimiento. Sus vídeos e imágenes son de pago y las vistas previas no se pueden publicar.
- La vista «Mis series» mide series, no crecimiento, y la lista debe dar la misma información que el 3D.
- Un músculo sin estiramiento es a propósito: no añadas ninguno de espalda baja o abdomen sin preguntar.
- «Aliviar» son consejos de salud: cada cambio necesita una fuente fiable enlazada, no promete curar y mantiene «Cuándo pedir ayuda». La zona lumbar no lleva ejercicios ni masajes.
- Las imágenes son de Gym visual: mantén el texto «© Gym visual» y el enlace a gymvisual.com. Un ejercicio sin imagen no lleva `media`.

## Estilo
- Aspecto de app de Apple: letra del sistema (`font-display` para títulos, `font-figure` para cifras), listas agrupadas en tarjeta y menú flotante. Cristal (Liquid Glass): `glass` en tarjetas y botones, `glass-float` (con desenfoque, cuesta más) solo en lo que flota, y `glass-rim` para el borde de luz de lo que ya tiene color; campos y pistas, `bg-fill`. Detrás hay una luz roja suave (`--glow`) que acaba arriba y abajo en `--edge`, el fondo de `<html>`: Safari pinta con él sus barras, menos en el descanso, que es negro puro. El contraste se mide con el peor fondo Sin marcos: se separa con color de fondo
- El rojo es para lo que se toca o se está haciendo; una pantalla, un solo botón rojo
- Colores solo con las variables de `globals.css`; cada color nuevo necesita su valor en los dos temas y contraste ≥ 4,5
- Texto ≥ 13 px, zonas de toque ≥ 44 px, iconos SVG de `icons.jsx`, textos en español
- El cuerpo en 3D solo dibuja si algo cambia (`frameloop="demand"`); una animación, solo mientras se ve y no está en pausa. Con «reducir movimiento» empieza en pausa
- El tema sigue al del móvil salvo que se fije en Ajustes (`shared/theme.js`)

## Testing
La app debe verse perfecta en:
- iPhone 15 (Safari, Chrome)
- Resolución 430px max-width
- Con safe-area-inset para notch
- Girado, en tableta y en ordenador: variante `wide` de `globals.css` (menú a la izquierda y dos columnas); `short` es solo el móvil girado
