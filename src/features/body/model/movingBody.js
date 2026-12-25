import { Color, DoubleSide, Group, Matrix4, MeshLambertMaterial, SkinnedMesh } from 'three';
import { getPose } from './poses';
import { createProp } from './props';
import { applyPose, createRig } from './rig';

// Un cuerpo que hace un movimiento, con lo que lo rodea.
// levels: { [músculo]: 3 si es de los principales, 1 si ayuda }
export function createMovingBody(parts, move, levels) {
  const object = new Group();
  const rig = createRig();
  object.add(rig.root);

  const meshes = parts.map(({ name, geometry }) => {
    // Un color por lado: 0 el izquierdo, 1 el derecho.
    const mesh = new SkinnedMesh(geometry, [0, 1].map(() => new MeshLambertMaterial({ side: DoubleSide })));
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
    // progress: de 0 a 1. colors: { resto, hueso, muscle, help, relaxed, tense, rope }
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
      for (const prop of props) prop.dispose();
      for (const mesh of meshes) for (const material of mesh.material) material.dispose();
    },
  };
}
