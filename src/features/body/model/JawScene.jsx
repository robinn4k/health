import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Color, DoubleSide, Float32BufferAttribute, Mesh, MeshBasicMaterial, Raycaster, Vector3 } from 'three';
import modelUrl from './cabeza.glb?url';
import Controls from './Controls';
import { JAW_MOVES, MAX_ANGLE, openPoint } from './jaw';
import { partsLoader } from './loadParts';
import { createMaterial } from './studio';

const CENTER = 1.595;
const DISTANCE = { start: 0.62, min: 0.35, max: 0.85 };
const START_ANGLE = 0.95;
const CIRCLE = 0.009;
const FINGER = 0.007;
const POINTS = 24;

const loadHead = partsLoader(modelUrl);

// Cada pieza lleva como «morph» su forma con la boca abierta del todo.
export const loadParts = () => loadHead().then(parts => parts.map(part => {
  const geometry = part.geometry.clone();
  const { position } = geometry.attributes;
  const start = [];
  const open = [];
  const v = new Vector3();
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i).multiply(part.scale).add(part.position);
    start.push(v.x, v.y, v.z);
    open.push(...openPoint(part.name, v.toArray()));
  }
  geometry.setAttribute('position', new Float32BufferAttribute(start, 3));
  geometry.morphAttributes.position = [new Float32BufferAttribute(open, 3)];
  geometry.computeBoundingBox(); // la del archivo va en otras unidades
  geometry.computeBoundingSphere();
  return { name: part.name, geometry };
}));

// Recorrido de los dedos: un círculo pegado al músculo.
function getTouchPath(parts, { part, y, z }) {
  const mesh = new Mesh(parts.find(p => p.name === part).geometry, new MeshBasicMaterial({ side: DoubleSide }));
  mesh.morphTargetInfluences = [0];
  const ray = new Raycaster();
  return Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * 2 * Math.PI;
    const from = new Vector3(0.2, y + CIRCLE * Math.sin(angle), z + CIRCLE * Math.cos(angle));
    ray.set(from, new Vector3(-1, 0, 0));
    const hit = ray.intersectObject(mesh)[0];
    return hit?.point;
  }).filter(Boolean);
}

// colors: { bone, teeth, relaxed, tense, finger }. Solo dibuja mientras se mueve.
export default function JawScene({ parts, colors, move, isPlaying }) {
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: 25, position: [Math.sin(START_ANGLE) * DISTANCE.start, CENTER, Math.cos(START_ANGLE) * DISTANCE.start], near: 0.05, far: 5 }}
    >
      <Controls center={CENTER} range={[1.53, 1.67]} distance={DISTANCE} />
      <Head parts={parts} colors={colors} move={JAW_MOVES[move]} isPlaying={isPlaying} />
    </Canvas>
  );
}

function Head({ parts, colors, move, isPlaying }) {
  const invalidate = useThree(state => state.invalidate);
  const meshes = useRef({});
  const fingers = useRef([]);
  const time = useRef(0);
  const path = useMemo(() => move.touch && getTouchPath(parts, move.touch), [parts, move]);
  const [relaxed, tense] = useMemo(() => [new Color(colors.relaxed), new Color(colors.tense)], [colors]);

  const materials = useMemo(() => Object.fromEntries(
    parts.map(({ name }) => [name, createMaterial(name === 'masetero' || name === 'temporal' ? 'muscle' : 'bone')])
  ), [parts]);

  useEffect(() => { time.current = move.still; }, [move]);
  useEffect(() => { invalidate(); }, [move, colors, isPlaying, invalidate]);

  useFrame((_, delta) => {
    // Tras un rato sin dibujar, `delta` llega enorme.
    if (isPlaying) time.current = (time.current + Math.min(delta, 0.05) / move.seconds) % 1;
    const { angle, tension } = move.at(time.current);
    for (const [name, mesh] of Object.entries(meshes.current)) {
      if (!mesh) continue;
      mesh.morphTargetInfluences[0] = angle / MAX_ANGLE;
      if (name === 'masetero' || name === 'temporal') mesh.material.color.lerpColors(relaxed, tense, tension);
    }
    if (path?.length) {
      const place = time.current * path.length;
      const from = path[Math.floor(place) % path.length];
      const to = path[Math.ceil(place) % path.length];
      fingers.current.forEach((finger, i) => {
        finger?.position.lerpVectors(from, to, place % 1);
        if (finger && i === 1) finger.position.x *= -1;
      });
    }
    if (isPlaying) invalidate();
  });

  return (
    <>
      {parts.map(({ name, geometry }) => (
        <mesh key={name} ref={(mesh) => { meshes.current[name] = mesh; }} geometry={geometry} morphTargetInfluences={[0]}>
          <primitive object={materials[name]} attach="material" color={name.startsWith('dientes') ? colors.teeth : colors.bone} />
        </mesh>
      ))}
      {path && [0, 1].map(i => (
        <mesh key={i} ref={(mesh) => { fingers.current[i] = mesh; }}>
          <sphereGeometry args={[FINGER, 20, 14]} />
          <meshStandardMaterial color={colors.finger} roughness={0.6} />
        </mesh>
      ))}
    </>
  );
}
