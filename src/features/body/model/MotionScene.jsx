import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float32BufferAttribute, Vector3 } from 'three';
import Controls from './Controls';
import modelUrl from './cuerpo-movil.glb?url';
import { partsLoader } from './loadParts';
import { createMovingBody } from './movingBody';
import { getProgress, STILL } from './poses';
import { createFloor } from './studio';

const FOV = 25;
const TILT = 0.17; // la cámara mira un poco desde arriba, para ver el suelo
const FLOOR_RADIUS = 1.25;
const SHADOWS = { size: 1.5, center: 0.9 };

const loadBody = partsLoader(modelUrl);

// Cada pieza, en metros y con sus triángulos separados: izquierda y derecha.
export const loadParts = () => loadBody().then(parts => parts.map(({ name, geometry: original, position, scale }) => {
  const geometry = original.clone();
  const points = geometry.attributes.position;
  const array = [];
  const v = new Vector3();
  for (let i = 0; i < points.count; i++) array.push(...v.fromBufferAttribute(points, i).multiply(scale).add(position));
  geometry.setAttribute('position', new Float32BufferAttribute(array, 3));

  const index = geometry.index.array;
  const left = [];
  const right = [];
  for (let i = 0; i < index.length; i += 3) {
    const x = array[index[i] * 3] + array[index[i + 1] * 3] + array[index[i + 2] * 3];
    (x >= 0 ? left : right).push(index[i], index[i + 1], index[i + 2]);
  }
  geometry.setIndex([...left, ...right]);
  geometry.clearGroups();
  geometry.addGroup(0, left.length, 0);
  geometry.addGroup(left.length, right.length, 1);
  return { name, geometry };
}));

// Un cuerpo que se mueve entre dos posturas. Solo dibuja mientras se mueve.
// colors: los de movingBody.js y, para el suelo, `floor` y `shadow`
export default function MotionScene({ parts, colors, move, levels, isPlaying }) {
  const { view, focus: [center, size], shift: [x, z] = [0, 0] } = move;
  const distance = useMemo(() => {
    const start = size / 2 / Math.tan(FOV / 2 * Math.PI / 180);
    return { start, min: start * 0.4, max: start * 1.2 };
  }, [size]);
  const range = useMemo(() => [Math.max(0.1, center - size / 3), center + size / 3], [center, size]);
  const angle = view * Math.PI / 180;
  const flat = Math.cos(TILT) * distance.start;

  return (
    <Canvas
      flat
      shadows="percentage"
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: FOV, position: [Math.sin(angle) * flat, center + Math.sin(TILT) * distance.start, Math.cos(angle) * flat], near: 0.1, far: 20 }}
    >
      <Controls center={center} range={range} distance={distance} tilt={TILT} shadows={SHADOWS} />
      <group position={[-x, 0, -z]}>
        <Body parts={parts} colors={colors} move={move} levels={levels} isPlaying={isPlaying} />
      </group>
      <Floor colors={colors} />
    </Canvas>
  );
}

function Floor({ colors }) {
  const floor = useMemo(() => createFloor(FLOOR_RADIUS), []);
  useEffect(() => () => floor.dispose(), [floor]);
  useEffect(() => { floor.setColors(colors); }, [floor, colors]);
  return <primitive object={floor.object} />;
}

function Body({ parts, colors, move, levels, isPlaying }) {
  const invalidate = useThree(state => state.invalidate);
  const time = useRef(STILL);
  const body = useMemo(() => createMovingBody(parts, move, levels), [parts, move, levels]);

  useEffect(() => () => body.dispose(), [body]);
  useEffect(() => { invalidate(); }, [body, colors, isPlaying, invalidate]);

  useFrame((_, delta) => {
    // Tras un rato sin dibujar, `delta` llega enorme.
    if (isPlaying) time.current = (time.current + Math.min(delta, 0.05) / move.seconds) % 1;
    body.update(getProgress(time.current, move.isLift), colors);
    if (isPlaying) invalidate();
  });

  return <primitive object={body.object} />;
}
