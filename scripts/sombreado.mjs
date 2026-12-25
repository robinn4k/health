// Calcula cuánto tapan a cada punto los que tiene cerca y lo guarda en el modelo
// (_AO): así los pliegues entre músculos se ven más oscuros sin gastar nada en el
// móvil. Si el cuerpo se mueve, añade además `sombra`: una silueta muy simplificada
// que solo sirve para proyectar la sombra. Ver docs/modelo-3d.md.
//   node sombreado.mjs modelo.glb
import fs from 'node:fs';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as T from 'three';
import { MeshBVH } from 'three-mesh-bvh';

const FAR = 0.045; // metros: más lejos ya no hace sombra
const RAYS = 64;
const SHADOW_TRIANGLES = 9000;
const [file] = process.argv.slice(2);

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const document = await io.read(file);

const pieces = [];
const points = [];
const index = [];
const v = new T.Vector3();
for (const node of document.getRoot().listNodes()) {
  const [primitive] = node.getMesh()?.listPrimitives() ?? [];
  if (!primitive) continue;
  const matrix = new T.Matrix4().fromArray(node.getWorldMatrix());
  const position = primitive.getAttribute('POSITION');
  const start = points.length / 3;
  for (let i = 0; i < position.getCount(); i++) points.push(...v.fromArray(position.getElement(i, [])).applyMatrix4(matrix));
  for (const i of primitive.getIndices().getArray()) index.push(start + i);
  pieces.push({ primitive, start, matrix: new T.Matrix3().getNormalMatrix(matrix) });
}
const all = new T.BufferGeometry();
all.setAttribute('position', new T.Float32BufferAttribute(points, 3));
all.setIndex(index);
const bvh = new MeshBVH(all);

// Direcciones repartidas por la media esfera, más hacia arriba.
const directions = Array.from({ length: RAYS }, (_, i) => {
  const r = Math.sqrt((i + 0.5) / RAYS);
  const a = i * Math.PI * (3 - Math.sqrt(5));
  return new T.Vector3(r * Math.cos(a), r * Math.sin(a), Math.sqrt(1 - r * r));
});
const ray = new T.Ray();
const normal = new T.Vector3();
const turn = new T.Quaternion();
const Z = new T.Vector3(0, 0, 1);
const buffer = document.getRoot().listBuffers()[0];
for (const { primitive, start, matrix } of pieces) {
  const normals = primitive.getAttribute('NORMAL');
  const open = new Uint8Array(normals.getCount());
  for (let i = 0; i < open.length; i++) {
    normal.fromArray(normals.getElement(i, [])).applyMatrix3(matrix).normalize();
    turn.setFromUnitVectors(Z, normal);
    let covered = 0;
    for (const direction of directions) {
      ray.direction.copy(direction).applyQuaternion(turn);
      ray.origin.fromArray(points, (start + i) * 3).addScaledVector(normal, 0.0012);
      const hit = bvh.raycastFirst(ray, T.DoubleSide, 0, FAR);
      if (hit) covered += 1 - hit.distance / FAR;
    }
    open[i] = Math.round(255 * (1 - covered / RAYS));
  }
  primitive.setAttribute('_AO', document.createAccessor().setType('SCALAR').setNormalized(true).setArray(open).setBuffer(buffer));
}
if (pieces.every(({ primitive }) => primitive.getAttribute('JOINTS_0'))) addShadow();
await document.transform(meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await io.write(file, document);
console.log(file, fs.statSync(file).size, 'bytes');

function addShadow() {
  const [simple] = MeshoptSimplifier.simplifySloppy(new Uint32Array(index), new Float32Array(points), 3, null, SHADOW_TRIANGLES * 3, 1);
  const used = [...new Set(simple)];
  const place = new Map(used.map((from, to) => [from, to]));
  const join = (name) => {
    const all = pieces.flatMap(({ primitive }) => [...Array(primitive.getAttribute(name).getCount()).keys()].map(i => primitive.getAttribute(name).getElement(i, [])));
    return used.flatMap(i => all[i]);
  };
  const accessor = (type, array) => document.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const primitive = document.createPrimitive()
    .setIndices(accessor('SCALAR', new Uint16Array(simple.map(i => place.get(i)))))
    .setAttribute('POSITION', accessor('VEC3', new Float32Array(used.flatMap(i => points.slice(i * 3, i * 3 + 3)))))
    .setAttribute('JOINTS_0', accessor('VEC4', new Uint8Array(join('JOINTS_0'))))
    .setAttribute('WEIGHTS_0', accessor('VEC4', new Float32Array(join('WEIGHTS_0'))));
  const node = document.createNode('sombra').setMesh(document.createMesh('sombra').addPrimitive(primitive));
  document.getRoot().listScenes()[0].addChild(node);
  console.log('sombra:', simple.length / 3, 'triángulos');
}
