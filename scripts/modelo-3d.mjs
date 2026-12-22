// Genera src/features/body/model/cuerpo.glb a partir de Écorché.
// Uso y paquetes que necesita: docs/modelo-3d.md
import {Document,NodeIO} from '@gltf-transform/core';import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dequantize,weldPrimitive,simplifyPrimitive,meshopt,transformMesh} from '@gltf-transform/functions';
import {MeshoptDecoder,MeshoptEncoder,MeshoptSimplifier} from 'meshoptimizer';import * as T from 'three';import {MeshBVH} from 'three-mesh-bvh';import fs from 'fs';import {Worker,isMainThread,workerData,parentPort} from 'worker_threads';
function cull({parts,w0,W}){const tri=()=>parts.reduce((a,p)=>a+p.idx.length/3,0);
const all=new T.BufferGeometry(),ap=new Float32Array(tri()*9);let w=0;for(const p of parts)for(const i of p.idx){ap[w++]=p.pos[i*3];ap[w++]=p.pos[i*3+1];ap[w++]=p.pos[i*3+2]}
all.setAttribute('position',new T.BufferAttribute(ap,3));const bvh=new MeshBVH(all);
const dirs=[];for(const e of [-.3,0,.3])for(let a=0;a<24;a++){const t=(a+e)/24*Math.PI*2;dirs.push(new T.Vector3(Math.cos(t)*Math.cos(e),Math.sin(e),Math.sin(t)*Math.cos(e)))}
const ray=new T.Ray(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3(),mid=new T.Vector3();
const res=[];parts.forEach((p,pi)=>{const o=[];for(let i=0;i<p.idx.length;i+=3){if((i/3)%W!==w0){continue}const t=[0,1,2].map(k=>p.idx[i+k]);[a,b,c].forEach((v,k)=>v.fromArray(p.pos,t[k]*3));const nn=new T.Vector3().subVectors(b,a).cross(mid.subVectors(c,a)).normalize();let vis=false;
 for(const [u,v,q] of [[1/3,1/3,1/3],[.8,.1,.1],[.1,.8,.1],[.1,.1,.8]]){mid.set(0,0,0).addScaledVector(a,u).addScaledVector(b,v).addScaledVector(c,q);for(const d of dirs){if(d.dot(nn)<=0.02)continue;ray.origin.copy(mid).addScaledVector(d,2e-4);ray.direction.copy(d);if(!bvh.raycastFirst(ray,T.DoubleSide)){vis=true;break}}if(vis)break}
 if(vis)o.push(i)}res[pi]=o});return res
}
if(!isMainThread){parentPort.postMessage(cull(workerData))}else{
await Promise.all([MeshoptDecoder.ready,MeshoptEncoder.ready,MeshoptSimplifier.ready]);
const G=[['pecho',/pectoralis major/],['hombro-anterior',/Clavicular part of .*deltoid/],['hombro-lateral',/Acromial part of/],['hombro-posterior',/Spinal part of/],
['triceps',/triceps brachii/],['biceps',/biceps brachii|brachialis$/],['antebrazo',/brachioradialis|carpi|pronator teres|palmaris|extensor digitorum$|flexor digitorum superficialis|extensor digiti minimi|(flexor|extensor|abductor) pollicis longus|extensor pollicis brevis$/],
['trapecio',/Descending part of .*trapezius/],['espalda-media',/(Transverse|Ascending) part of .*trapezius|rhomboid|infraspinatus|teres (major|minor)/],['dorsal',/latissimus/],['lumbar',/thoracolumbar/],
['abdomen',/rectus abdominis|Linea alba/],['oblicuos',/external oblique/],['gluteo',/gluteus (maximus|medius)/],['cuadriceps',/rectus femoris|vastus (lateralis|medialis)/],['femoral',/biceps femoris|semitendinosus|semimembranosus/],['gemelo',/gastrocnemius|soleus/]];
const S=Object.fromEntries(JSON.parse(fs.readFileSync('ecorche.structures.json')).map(x=>[x.name,x]));
// Corta los triángulos por f=0: [f>0, f<0]
function split(p,f){const pos=[...p.pos],nor=[...p.nor],v=Array.from({length:pos.length/3},(_,i)=>f(pos[i*3],pos[i*3+1],pos[i*3+2])),A=[],B=[],cache=new Map();
 const mid=(i,j)=>{const k=i<j?i+'_'+j:j+'_'+i;if(!cache.has(k)){const t=v[i]/(v[i]-v[j]);cache.set(k,pos.length/3);for(let c=0;c<3;c++)pos.push(pos[i*3+c]+(pos[j*3+c]-pos[i*3+c])*t);for(let c=0;c<3;c++)nor.push(nor[i*3+c]+(nor[j*3+c]-nor[i*3+c])*t)}return cache.get(k)};
 for(let i=0;i<p.idx.length;i+=3){const t=p.idx.slice(i,i+3);for(const [sg,out] of [[1,A],[-1,B]]){const q=[];for(let k=0;k<3;k++){const a=t[k],b=t[(k+1)%3],ia=v[a]*sg>=0,ib=v[b]*sg>=0;if(ia)q.push(a);if(ia!==ib)q.push(mid(a,b))}for(let k=1;k+1<q.length;k++)out.push(q[0],q[k],q[k+1])}}
 const P=new Float32Array(pos),N=new Float32Array(nor);return[{...p,pos:P,nor:N,idx:A},{...p,pos:P,nor:N,idx:B}]}
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder,'meshopt.encoder':MeshoptEncoder});
const doc=await io.read('ecorche.meshopt.glb');
await doc.transform(dequantize());
const R=+process.argv[2]||.25,parts=[];// {g,pos,nor,idx}
const cut=JSON.parse(process.argv[3]||'{"ab":0.075,"lx":0.07,"ly":1.17}');
for(const n of doc.getRoot().listNodes()){const m=n.getMesh();if(!m)continue;const nm=n.getName(),s=S[nm];let g=G.find(([,r])=>r.test(nm))?.[0];
 const bone=s?.layer==='skeleton';if(!g){if(bone&&!/vertebra|Intervertebral|tooth|Ethmoid|Sphenoid|Vomer|palatine|concha|lacrimal/.test(nm)||s&&/superficial/i.test(s.layer))g=bone?'hueso':'resto';else continue}
 for(const p of m.listPrimitives()){for(const x of p.listSemantics())if(x!=='POSITION'&&x!=='NORMAL')p.setAttribute(x,null);
  weldPrimitive(p);const big=/external oblique|serratus/.test(nm)?.3:/latissimus|rectus abdominis/.test(nm)?.8:1;
  simplifyPrimitive(p,{simplifier:MeshoptSimplifier,ratio:R*big,error:.003});
  const M=new T.Matrix4().fromArray(n.getWorldMatrix()),N=new T.Matrix3().getNormalMatrix(M);const P=p.getAttribute('POSITION'),Q=p.getAttribute('NORMAL'),c=P.getCount(),pos=new Float32Array(c*3),nor=new Float32Array(c*3),v=new T.Vector3();
  for(let i=0;i<c;i++){v.fromArray(P.getElement(i,[])).applyMatrix4(M).toArray(pos,i*3);v.fromArray(Q.getElement(i,[])).applyMatrix3(N).normalize().toArray(nor,i*3)}
  let part={g,pos,nor,idx:Array.from(p.getIndices().getArray())};
  if(g==='oblicuos')part=split(part,(x,y,z)=>z>0?Math.abs(x)-.069:1)[0];
  if(g==='dorsal'){let lum;[lum,part]=split(part,(x,y)=>Math.min(.078,.078*(1.21-y)/.1)-Math.abs(x));part=split(part,(x,y)=>Math.max(Math.abs(x)-.05,1.21-y))[0];parts.push({...lum,g:'lumbar'})}
  parts.push(part);}}
const tri=()=>parts.reduce((a,p)=>a+p.idx.length/3,0);console.log('antes de quitar lo oculto',tri());
const W=4;const rs=await Promise.all([0,1,2,3].map(w0=>new Promise((ok,no)=>{const k=new Worker(new URL(import.meta.url),{workerData:{parts,w0,W}});k.on('message',ok);k.on('error',no)})));
parts.forEach((p,i)=>{const o=rs.flatMap(r=>r[i]).sort((a,b)=>a-b);p.idx=o.flatMap(k=>p.idx.slice(k,k+3))});
console.log('visibles',tri());
const out=new Document();out.createBuffer();const sc=out.createScene();const st={};
for(const g of [...new Set(parts.map(p=>p.g))]){const P=[],N=[],I=[];for(const p of parts.filter(p=>p.g===g)){const map=new Map();for(const i of p.idx){if(!map.has(i)){map.set(i,P.length/3);P.push(...p.pos.subarray(i*3,i*3+3));N.push(...p.nor.subarray(i*3,i*3+3))}I.push(map.get(i))}}
 st[g]=I.length/3;const B=out.getRoot().listBuffers()[0];const pr=out.createPrimitive().setAttribute('POSITION',out.createAccessor().setType('VEC3').setArray(new Float32Array(P)).setBuffer(B)).setAttribute('NORMAL',out.createAccessor().setType('VEC3').setArray(new Float32Array(N)).setBuffer(B)).setIndices(out.createAccessor().setType('SCALAR').setArray(new Uint32Array(I)).setBuffer(B));
 sc.addChild(out.createNode(g).setMesh(out.createMesh(g).addPrimitive(pr)))}
out.getRoot().getAsset().copyright='Écorché (github.com/Charleeh/ecorche), CC BY-SA 4.0. Based on BodyParts3D, © The Database Center for Life Science, CC BY 4.0, and Z-Anatomy by Gauthier Kervyn, CC BY-SA 4.0. Modified.';
await out.transform(meshopt({encoder:MeshoptEncoder,level:'high'}));await io.write('cuerpo.glb',out);console.log(fs.statSync('cuerpo.glb').size,JSON.stringify(st));

}
