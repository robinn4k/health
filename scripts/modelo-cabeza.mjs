// Genera src/features/body/model/cabeza.glb a partir de Écorché.
// Uso y paquetes que necesita: docs/modelo-3d.md
import { Document, NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dequantize, meshopt, simplifyPrimitive, weldPrimitive } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as T from 'three';
import fs from 'fs';

await Promise.all([MeshoptDecoder.ready, MeshoptEncoder.ready, MeshoptSimplifier.ready]);

// [pieza, nombres del original, parte de los triángulos que se queda]
const PARTS = [
  ['dientes-arriba', /upper .* tooth/, .35],
  ['dientes-abajo', /lower .* tooth/, .35],
  ['mandibula', /^Mandible$/, 1],
  ['masetero', /part of masseter/, 1],
  ['temporal', /temporalis$/, .8],
  ['craneo', /(Frontal|Occipital|Sphenoid|parietal|temporal|zygomatic|nasal|lacrimal) bone|maxilla|Vomer|Ethmoid|palatine|^Atlas$|^Axis$/, .45],
];

const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const doc = await io.read('ecorche.meshopt.glb');
await doc.transform(dequantize());

const groups = {};
for (const node of doc.getRoot().listNodes()) {
  const part = node.getMesh() && PARTS.find(([, names]) => names.test(node.getName()));
  if (!part) continue;
  const [id, , ratio] = part;
  const group = groups[id] ??= { pos: [], nor: [], idx: [] };
  const matrix = new T.Matrix4().fromArray(node.getWorldMatrix());
  const normalMatrix = new T.Matrix3().getNormalMatrix(matrix);
  const v = new T.Vector3();
  for (const p of node.getMesh().listPrimitives()) {
    for (const s of p.listSemantics()) if (s !== 'POSITION' && s !== 'NORMAL') p.setAttribute(s, null);
    weldPrimitive(p);
    if (ratio < 1) simplifyPrimitive(p, { simplifier: MeshoptSimplifier, ratio, error: .002 });
    const P = p.getAttribute('POSITION'), N = p.getAttribute('NORMAL'), start = group.pos.length / 3;
    for (let i = 0; i < P.getCount(); i++) {
      group.pos.push(...v.fromArray(P.getElement(i, [])).applyMatrix4(matrix).toArray());
      group.nor.push(...v.fromArray(N.getElement(i, [])).applyMatrix3(normalMatrix).normalize().toArray());
    }
    for (const i of p.getIndices().getArray()) group.idx.push(start + i);
  }
}

const out = new Document();
const buffer = out.createBuffer();
const scene = out.createScene();
for (const [id, { pos, nor, idx }] of Object.entries(groups)) {
  const accessor = (type, array) => out.createAccessor().setType(type).setArray(array).setBuffer(buffer);
  const primitive = out.createPrimitive()
    .setAttribute('POSITION', accessor('VEC3', new Float32Array(pos)))
    .setAttribute('NORMAL', accessor('VEC3', new Float32Array(nor)))
    .setIndices(accessor('SCALAR', new Uint32Array(idx)));
  scene.addChild(out.createNode(id).setMesh(out.createMesh(id).addPrimitive(primitive)));
  const box = new T.Box3().setFromArray(pos);
  console.log(id, idx.length / 3, box.min.toArray().map(n => n.toFixed(3)).join(), box.max.toArray().map(n => n.toFixed(3)).join());
}
out.getRoot().getAsset().copyright = 'Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0. Modified.';
await out.transform(meshopt({ encoder: MeshoptEncoder, level: 'high' }));
await io.write('cabeza.glb', out);
console.log(fs.statSync('cabeza.glb').size, 'bytes');
