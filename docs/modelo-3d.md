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
