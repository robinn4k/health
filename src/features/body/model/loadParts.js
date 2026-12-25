import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { withShade } from './studio';

// Devuelve una función que carga las piezas de un modelo, una sola vez.
export function partsLoader(url) {
  let parts;
  return () => {
    parts ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url)
      .then(({ scene }) => scene.children.map(({ name, geometry, position, scale }) => ({ name, geometry: withShade(geometry), position, scale })))
      .catch(error => {
        parts = undefined; // para poder reintentar
        throw error;
      });
    return parts;
  };
}
