import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Color, DoubleSide, Float32BufferAttribute, Matrix4, MeshLambertMaterial, SkinnedMesh, Vector3 } from 'three';
import Controls from './Controls';
import modelUrl from './cuerpo-movil.glb?url';
import { partsLoader } from './loadParts';
import { applyPose, createRig } from './rig';
import { getPose, getProgress, STILL } from './stretchMoves';

const FOV = 25;
const TILT = 0.17; // la cámara mira un poco desde arriba, para ver el suelo
const FLOOR_RADIUS = 1;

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
// colors: { resto, hueso, muscle, relaxed, tense, props, rope }
export default function MotionScene({ parts, colors, move, muscles, isPlaying }) {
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
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: FOV, position: [Math.sin(angle) * flat, center + Math.sin(TILT) * distance.start, Math.cos(angle) * flat], near: 0.1, far: 20 }}
    >
      <hemisphereLight args={['#ffffff', '#8a8a8a', 1.9]} />
      <Controls center={center} range={range} distance={distance} tilt={TILT} />
      <group position={[-x, 0, -z]}>
        <Body parts={parts} colors={colors} move={move} muscles={muscles} isPlaying={isPlaying} />
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[FLOOR_RADIUS, 48]} />
        <meshBasicMaterial color={colors.props} />
      </mesh>
    </Canvas>
  );
}

function Body({ parts, colors, move, muscles, isPlaying }) {
  const invalidate = useThree(state => state.invalidate);
  const time = useRef(STILL);
  const props = useRef([]);
  const [relaxed, tense] = useMemo(() => [new Color(colors.relaxed), new Color(colors.tense)], [colors]);

  const { rig, meshes } = useMemo(() => {
    const rig = createRig();
    const meshes = parts.map(({ name, geometry }) => {
      const mesh = new SkinnedMesh(geometry, [0, 1].map(() => new MeshLambertMaterial({ side: DoubleSide })));
      mesh.name = name;
      mesh.frustumCulled = false; // sus límites son los del cuerpo de pie
      mesh.bind(rig.skeleton, new Matrix4());
      return mesh;
    });
    return { rig, meshes };
  }, [parts]);

  useEffect(() => () => {
    rig.skeleton.dispose();
    for (const mesh of meshes) for (const material of mesh.material) material.dispose();
  }, [rig, meshes]);

  useEffect(() => { invalidate(); }, [move, colors, isPlaying, invalidate]);

  useFrame((_, delta) => {
    // Tras un rato sin dibujar, `delta` llega enorme.
    if (isPlaying) time.current = (time.current + Math.min(delta, 0.05) / move.seconds) % 1;
    const progress = getProgress(time.current);
    const { pointOn } = applyPose(rig, getPose(move, progress));
    move.props?.forEach((prop, i) => placeProp(props.current[i], prop, progress, pointOn));
    for (const { name, material } of meshes) {
      material.forEach((side, i) => {
        if (muscles.includes(name) && (move.side[name] ?? move.side).includes('LR'[i])) side.color.lerpColors(relaxed, tense, progress);
        else side.color.set(colors[name] ?? colors.muscle);
      });
    }
    if (isPlaying) invalidate();
  });

  return (
    <>
      <primitive object={rig.root} />
      {meshes.map(mesh => <primitive key={mesh.name} object={mesh} />)}
      {move.props?.map((prop, i) => (
        <mesh key={i} ref={(mesh) => { props.current[i] = mesh; }} position={prop.at}>
          {prop.box && <boxGeometry args={prop.box} />}
          {prop.ball && <sphereGeometry args={[prop.ball, 48, 32]} />}
          {prop.rope && <cylinderGeometry args={[prop.rope, prop.rope, 1, 12]} />}
          <meshLambertMaterial color={prop.rope ? colors.rope : colors.resto} transparent={!prop.rope} opacity={prop.rope ? 1 : 0.6} />
        </mesh>
      ))}
    </>
  );
}

const UP = new Vector3(0, 1, 0);

// La pelota rueda de `at` a `to`; el palo y la banda van de un extremo a otro.
function placeProp(mesh, { at, to, ends, extra = 0 }, progress, pointOn) {
  if (to) mesh.position.fromArray(at).lerp(new Vector3(...to), progress);
  if (!ends) return;
  const [a, b] = ends.map(([bone, point]) => pointOn(bone, point));
  const line = b.clone().sub(a);
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.scale.y = line.length() + 2 * extra;
  mesh.quaternion.setFromUnitVectors(UP, line.normalize());
}
