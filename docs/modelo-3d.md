# Cuerpo en 3D

`src/features/body/model/cuerpo.glb` (0,64 MB) es una adaptación de [Écorché](https://github.com/Charleeh/ecorche), con licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El archivo adaptado se distribuye con esa misma licencia.

Créditos del original: «Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0.»

## Cambios sobre el original
- Las piezas se agrupan en los 17 músculos de `data/muscles.js`, más `resto` (otros músculos) y `hueso`.
- El oblicuo se recorta por delante, porque su tendón tapaba el abdomen.
- La parte baja y central del dorsal pasa a `lumbar`, que en el original queda debajo.
- Trapecio es solo la parte alta; la media y la baja van en `espalda-media`.
- Se reducen los triángulos y se quitan los que no se ven al girar en horizontal. Por eso la cámara no sube ni baja de ángulo: desde arriba se verían huecos.

## Volver a generarlo
En una carpeta aparte, con `ecorche.meshopt.glb` y `ecorche.structures.json` del repositorio original y una copia de `scripts/modelo-3d.mjs`:

```bash
npm install @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer three three-mesh-bvh
node modelo-3d.mjs .25
```

Tarda minuto y medio y deja `cuerpo.glb`. Estos paquetes no son dependencias de la app.

# Cabeza en 3D

`src/features/body/model/cabeza.glb` (0,34 MB) sale del mismo original, con la misma licencia y los mismos créditos. Lleva cráneo, mandíbula, dientes, maseteros y temporales; se reducen los triángulos y no se quita nada más. Se genera igual, con una copia de `scripts/modelo-cabeza.mjs`:

```bash
node modelo-cabeza.mjs
```

Los movimientos están en `model/jaw.js`: cada punto gira alrededor de la articulación según lo unido que esté a la mandíbula. Son una ilustración, no una simulación médica.

# Aspecto

Luces, sombras y materiales están en `model/studio.js` y son los mismos en todas las escenas; los colores, en `globals.css`.

- **Pliegues:** cada punto de los modelos lleva apuntado cuánto lo tapan los de alrededor (`_AO`). Se calcula una vez, así que en el móvil no cuesta nada. Tras generar cualquier modelo hay que pasarle `scripts/sombreado.mjs`, con una copia en la carpeta de trabajo y `npm install three-mesh-bvh`:

```bash
node sombreado.mjs cuerpo-movil.glb
```

- **Luces:** una principal con sombra, otra por detrás que marca el borde y los reflejos de una sala. Van con la cámara.
- **Sombra en el suelo:** solo en los cuerpos que se mueven. La proyecta `sombra`, una silueta de unos 6.000 triángulos que también añade ese guion: con los músculos habría que dibujar el cuerpo entero dos veces.
- **Una sola cara por triángulo:** pintar las dos costaba casi un tercio más y no se nota.
- No se usan efectos sobre la imagen ya dibujada (oclusión en directo, brillos, desenfoque): gastan batería y piden otra librería.

# Cuerpo que se mueve

`src/features/body/model/cuerpo-movil.glb` (1,1 MB) es el mismo cuerpo, con cada punto repartido entre los huesos de `model/rig.js`. Mismo original, misma licencia y mismos créditos. Se genera con una copia de `scripts/modelo-movil.mjs` y de `src/features/body/model/rig.js` en la carpeta de trabajo:

```bash
node modelo-movil.mjs
```

- Si cambian los huesos de `rig.js` (posición, nombre u orden), hay que volver a generarlo.
- Las posturas están en `model/stretchMoves.js` y `model/exerciseMoves.js`: se dice dónde van la pelvis, los pies y las manos, y `rig.js` dobla rodillas y codos. Así manos y pies no resbalan de donde se apoyan; `tests/moves.test.js` lo comprueba.
- Los ejercicios funcionan igual (`model/pushMoves.js`, `pullMoves.js` y `legMoves.js`), con el esfuerzo más rápido que la vuelta. Están todos los de la rutina original; los demás del catálogo siguen solo con su imagen.
- El material son figuras de `model/props.js` (perfiles, tapizado, barras, mancuernas, poleas, placas, pelota…). Las máquinas se montan con las piezas de `equipment.js`: `tower` (torre de placas), `pulley` (torre con polea y cable), `shaft` (eje de los brazos) y `legs` (patas de banco). Las placas suben a la vez que el movimiento. No copian ninguna máquina concreta.
- Las posturas siguen los pasos y la imagen de cada estiramiento o ejercicio, pero están hechas a mano: son una ilustración, no una captura de movimiento. Los dedos se cierran los cuatro a la vez.
