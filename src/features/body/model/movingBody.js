import { Color, Group, Matrix4, MeshBasicMaterial, SkinnedMesh } from 'three';
import { getPose } from './poses';
import { createProp } from './props';
import { applyPose, createRig } from './rig';
import { createMaterial } from './studio';

// Un cuerpo que hace un movimiento, con lo que lo rodea.
// levels: { [músculo]: 3 si es de los principales, 1 si ayuda }
export function createMovingBody(parts, move, levels) {
  const object = new Group();
  const rig = createRig();
  object.add(rig.root);

  // La sombra la da una silueta simplificada que no se ve: con los músculos habría
  // que dibujar el cuerpo entero dos veces.
  const outline = parts.find(({ name }) => name === 'sombra');
  const shadow = outline && new SkinnedMesh(outline.geometry, new MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  if (shadow) {
    shadow.castShadow = true;
    shadow.frustumCulled = false;
    shadow.bind(rig.skeleton, new Matrix4());
    object.add(shadow);
  }

  const meshes = parts.filter(part => part !== outline).map(({ name, geometry }) => {
    // Un color por lado: 0 el izquierdo, 1 el derecho.
    const mesh = new SkinnedMesh(geometry, [0, 1].map(() => createMaterial(name === 'hueso' || name === 'resto' ? 'bone' : 'muscle')));
    mesh.name = name;
    mesh.frustumCulled = false; // sus límites son los del cuerpo de pie
    mesh.bind(rig.skeleton, new Matrix4());
    object.add(mesh);
    return mesh;
  });

  const props = (move.props ?? []).map(createProp);
  for (const prop of props) object.add(prop.object);

  const { side: sides = 'LR' } = move;
  const works = (name, i) => (typeof sides === 'string' ? sides : sides[name] ?? 'LR').includes('LR'[i]);

  return {
    object,
    // progress: de 0 a 1. colors: { resto, hueso, muscle, help, relaxed, tense, rubber, metal, pad, plate, frame }
    update(progress, colors) {
      const { pointOn } = applyPose(rig, getPose(move, progress));
      for (const prop of props) prop.update(progress, pointOn, colors);
      const active = new Color(colors.relaxed).lerp(new Color(colors.tense), progress);
      for (const { name, material } of meshes) {
        material.forEach((side, i) => {
          const level = works(name, i) ? levels[name] : undefined;
          side.color.set(level === 3 ? active : level ? colors.help : colors[name] ?? colors.muscle);
        });
      }
    },
    dispose() {
      rig.skeleton.dispose();
      shadow?.material.dispose();
      for (const prop of props) prop.dispose();
      for (const mesh of meshes) for (const material of mesh.material) material.dispose();
    },
  };
}
