import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BackSide, MeshBasicMaterial, Vector3 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import modelUrl from './cuerpo.glb?url';

const CENTER = 0.87; // mitad de la altura del cuerpo, en metros
const DISTANCE = { start: 4.1, min: 1.3, max: 4.6 };
const FOV = 25;
const TURN_SPEED = 7;
const OUTLINE = 0.006;
const MAX_TAP = 8; // px: si el dedo se mueve más, era un giro
const UP = new Vector3(0, 1, 0);

let bodyParts;

// Piezas del cuerpo: una por músculo, más «resto» y «hueso». Se cargan una vez.
export function loadParts() {
  bodyParts ??= new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(modelUrl)
    .then(({ scene }) => scene.children.map(({ name, geometry, position, scale }) => ({ name, geometry, position, scale })))
    .catch(error => {
      bodyParts = undefined; // para poder reintentar
      throw error;
    });
  return bodyParts;
}

// Solo dibuja cuando algo cambia (frameloop="demand").
export default function BodyScene({ parts, colors, selectedId, startAngle, turn, onSelect }) {
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: FOV, position: [Math.sin(startAngle) * DISTANCE.start, CENTER, Math.cos(startAngle) * DISTANCE.start], near: 0.1, far: 20 }}
    >
      <hemisphereLight args={['#ffffff', '#8a8a8a', 1.9]} />
      <Controls turn={turn} />
      {parts.map(part => {
        const isMuscle = part.name in colors.muscles;
        return (
          <mesh
            key={part.name}
            geometry={part.geometry}
            position={part.position}
            scale={part.scale}
            onClick={(e) => {
              e.stopPropagation(); // solo la pieza de delante
              if (e.delta <= MAX_TAP) onSelect?.(isMuscle ? part.name : null);
            }}
          >
            <meshLambertMaterial color={isMuscle ? colors.muscles[part.name] : colors[part.name]} />
          </mesh>
        );
      })}
      {parts.filter(part => part.name === selectedId).map(part => (
        <Outline key={part.name} part={part} color={colors.outline} />
      ))}
    </Canvas>
  );
}

// La misma pieza, algo hinchada y vista por dentro: solo asoma el borde.
function Outline({ part, color }) {
  const material = useMemo(() => {
    const outline = new MeshBasicMaterial({ side: BackSide });
    outline.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `vec3 transformed = position + normal * ${(OUTLINE / part.scale.x).toFixed(6)};`
      );
    };
    outline.customProgramCacheKey = () => `outline-${part.name}`;
    return outline;
  }, [part]);

  return (
    <mesh geometry={part.geometry} position={part.position} scale={part.scale} raycast={() => null}>
      <primitive object={material} attach="material" color={color} />
    </mesh>
  );
}

// Un dedo gira en horizontal (en vertical sigue moviendo la página); dos dedos
// amplían y desplazan. `turn` = { angle } pide girar hasta un ángulo.
function Controls({ turn }) {
  const camera = useThree(state => state.camera);
  const canvas = useThree(state => state.gl.domElement);
  const invalidate = useThree(state => state.invalidate);
  const controls = useRef(null);
  const goal = useRef(null);
  const light = useRef(null);

  useEffect(() => {
    const orbit = new OrbitControls(camera, canvas);
    orbit.target.set(0, CENTER, 0);
    orbit.minPolarAngle = Math.PI / 2;
    orbit.maxPolarAngle = Math.PI / 2;
    orbit.minDistance = DISTANCE.min;
    orbit.maxDistance = DISTANCE.max;
    orbit.enableDamping = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    orbit.dampingFactor = 0.15;
    canvas.style.touchAction = 'pan-y';
    const redraw = () => invalidate();
    const stopTurn = () => { goal.current = null; };
    orbit.addEventListener('change', redraw);
    orbit.addEventListener('start', stopTurn);
    canvas.addEventListener('webglcontextrestored', redraw);
    controls.current = orbit;
    invalidate();
    return () => {
      canvas.removeEventListener('webglcontextrestored', redraw);
      orbit.dispose();
    };
  }, [camera, canvas, invalidate]);

  useEffect(() => {
    if (!turn) return;
    goal.current = turn.angle;
    invalidate();
  }, [turn, invalidate]);

  useFrame((_, delta) => {
    const orbit = controls.current;
    if (!orbit) return;

    if (goal.current !== null) {
      const left = shortestTurn(goal.current - orbit.getAzimuthalAngle());
      // Tras un rato sin dibujar, `delta` llega enorme.
      const share = orbit.enableDamping ? 1 - Math.exp(-TURN_SPEED * Math.min(delta, 0.04)) : 1;
      const isLast = share === 1 || Math.abs(left) < 0.01;
      camera.position.sub(orbit.target).applyAxisAngle(UP, isLast ? left : left * share).add(orbit.target);
      if (isLast) goal.current = null;
      invalidate();
    }
    orbit.update();

    // Que el cuerpo no se pueda sacar de la pantalla.
    const height = Math.min(1.6, Math.max(0.15, orbit.target.y));
    camera.position.x -= orbit.target.x;
    camera.position.z -= orbit.target.z;
    camera.position.y = height;
    orbit.target.set(0, height, 0);

    // La luz va con la cámara: la espalda se ve igual de bien que el frente.
    light.current.position.copy(camera.position).add(UP);
  });

  return <directionalLight ref={light} intensity={1.7} />;
}

const shortestTurn = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));
