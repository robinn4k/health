import { useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { BackSide, MeshBasicMaterial } from 'three';
import Controls from './Controls';
import modelUrl from './cuerpo.glb?url';
import { partsLoader } from './loadParts';
import { createMaterial } from './studio';

const CENTER = 0.87; // mitad de la altura del cuerpo, en metros
const DISTANCE = { start: 4.1, min: 1.3, max: 4.6 };
const FOV = 25;
const OUTLINE = 0.006;
const MAX_TAP = 8; // px: si el dedo se mueve más, era un giro

// Piezas del cuerpo: una por músculo, más «resto» y «hueso».
export const loadParts = partsLoader(modelUrl);

// Solo dibuja cuando algo cambia (frameloop="demand").
export default function BodyScene({ parts, colors, selectedId, startAngle, turn, onSelect }) {
  return (
    <Canvas
      flat
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ fov: FOV, position: [Math.sin(startAngle) * DISTANCE.start, CENTER, Math.cos(startAngle) * DISTANCE.start], near: 0.1, far: 20 }}
    >
      <Controls turn={turn} center={CENTER} range={[0.15, 1.6]} distance={DISTANCE} />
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
            <Finish kind={isMuscle ? 'muscle' : 'bone'} color={isMuscle ? colors.muscles[part.name] : colors[part.name]} />
          </mesh>
        );
      })}
      {parts.filter(part => part.name === selectedId).map(part => (
        <Outline key={part.name} part={part} color={colors.outline} />
      ))}
    </Canvas>
  );
}

function Finish({ kind, color }) {
  const material = useMemo(() => createMaterial(kind), [kind]);
  return <primitive object={material} attach="material" color={color} />;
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
