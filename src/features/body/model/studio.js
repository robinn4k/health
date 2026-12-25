// El aspecto de todo lo que se ve en 3D: luces, sombras y materiales.
import {
  CanvasTexture, CircleGeometry, Color, DirectionalLight, Float32BufferAttribute, Group, HemisphereLight,
  Mesh, MeshBasicMaterial, MeshStandardMaterial, PMREMGenerator, ShadowMaterial, SRGBColorSpace, Vector3,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const UP = new Vector3(0, 1, 0);
const SHADE = { from: 0.08, to: 0.62 }; // qué parte del sombreado del modelo se aprovecha
const CREASE = new Color(0.36, 0.33, 0.36); // un pliegue tapado del todo

// Pasa el sombreado que trae el modelo (`_AO`, scripts/sombreado.mjs) a color.
export function withShade(geometry) {
  const open = geometry.getAttribute('_ao');
  if (!open) return geometry;
  const color = new Float32Array(open.count * 3);
  for (let i = 0; i < open.count; i++) {
    const x = Math.min(1, Math.max(0, (open.getX(i) - SHADE.from) / (SHADE.to - SHADE.from)));
    CREASE.toArray(color, i * 3);
    for (let k = i * 3; k < i * 3 + 3; k++) color[k] += (1 - color[k]) * x;
  }
  geometry.setAttribute('color', new Float32BufferAttribute(color, 3));
  geometry.deleteAttribute('_ao');
  return geometry;
}

// kind: el cuerpo ('bone', 'muscle') o el material (los demás)
const FINISH = {
  bone: { roughness: 0.62, envMapIntensity: 0.9 },
  muscle: { roughness: 0.46, envMapIntensity: 1 },
  metal: { roughness: 0.28, metalness: 0.85, envMapIntensity: 1.5 },
  rubber: { roughness: 0.55, envMapIntensity: 0.9 },
  plate: { roughness: 0.55, envMapIntensity: 0.9 },
  pad: { roughness: 0.75, envMapIntensity: 0.8 },
  frame: { roughness: 0.6, envMapIntensity: 0.9 },
  ball: { roughness: 0.75, envMapIntensity: 0.8 },
};
export function createMaterial(kind, options) {
  const isBody = kind === 'bone' || kind === 'muscle';
  return new MeshStandardMaterial({ ...FINISH[kind], ...(isBody && { vertexColors: true }), ...options });
}

// Luz de estudio que va con la cámara: la espalda se ve igual de bien que el frente.
// Con `size`, los metros que hay que cubrir, hay sombras (y el Canvas lleva `shadows`).
export function createStudio(gl, scene, { size, center = 0 } = {}) {
  const generator = new PMREMGenerator(gl);
  const room = new RoomEnvironment();
  const environment = generator.fromScene(room, 0.04);
  room.dispose();
  generator.dispose();
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.4;

  const lights = new Group();
  const key = new DirectionalLight('#fffaf4', 2.05);
  const rim = new DirectionalLight('#eef4ff', 1.9);
  lights.add(new HemisphereLight('#ffffff', '#8d8a92', 0.65), key, key.target, rim, rim.target);
  scene.add(lights);

  if (size) {
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.radius = 5;
    key.shadow.bias = -0.0006;
    key.shadow.normalBias = 0.012;
    Object.assign(key.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 0.5, far: 9 });
  }

  const back = new Vector3();
  const side = new Vector3();
  return {
    // target: a dónde mira la cámara
    update(camera, target) {
      back.copy(camera.position).sub(target).setY(0).normalize();
      side.crossVectors(UP, back);
      key.target.position.set(0, center, 0);
      key.position.copy(key.target.position).addScaledVector(back, 2.6).addScaledVector(side, -1.9).addScaledVector(UP, 3.6);
      rim.target.position.copy(target);
      rim.position.copy(target).addScaledVector(back, -2.5).addScaledVector(side, 1.6).addScaledVector(UP, 1.6);
    },
    dispose() {
      scene.remove(lights);
      scene.environment = null;
      key.dispose();
      environment.dispose();
    },
  };
}

// Un círculo que se funde con la página, y encima la sombra.
export function createFloor(radius) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const context = canvas.getContext('2d');
  const fade = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [at, alpha] of [[0, 1], [0.45, 0.85], [0.75, 0.35], [1, 0]]) fade.addColorStop(at, `rgba(255,255,255,${alpha})`);
  context.fillStyle = fade;
  context.fillRect(0, 0, 128, 128);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;

  const geometry = new CircleGeometry(radius, 64);
  const floor = new Mesh(geometry, new MeshBasicMaterial({ map, transparent: true, depthWrite: false }));
  const shadow = new Mesh(geometry, new ShadowMaterial({ transparent: true, depthWrite: false }));
  shadow.receiveShadow = true;
  shadow.position.z = 0.001;
  floor.renderOrder = -2;
  shadow.renderOrder = -1;
  const object = new Group();
  object.add(floor, shadow);
  object.rotation.x = -Math.PI / 2;
  return {
    object,
    setColors({ floor: color, shadow: strength }) {
      floor.material.color.set(color);
      shadow.material.opacity = strength;
    },
    dispose() {
      map.dispose();
      geometry.dispose();
      floor.material.dispose();
      shadow.material.dispose();
    },
  };
}
