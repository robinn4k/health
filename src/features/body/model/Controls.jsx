import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createStudio } from './studio';

const TURN_SPEED = 7;
const UP = new Vector3(0, 1, 0);

// Un dedo gira en horizontal (en vertical sigue moviendo la página); dos dedos
// amplían y desplazan. `turn` = { angle } pide girar hasta un ángulo.
// center: altura a la que mira. range: hasta dónde se puede desplazar en vertical.
// tilt: cuánto mira desde arriba, en radianes. shadows: ver createStudio.
export default function Controls({ turn, center, range, distance, tilt = 0, shadows }) {
  const camera = useThree(state => state.camera);
  const gl = useThree(state => state.gl);
  const scene = useThree(state => state.scene);
  const canvas = gl.domElement;
  const invalidate = useThree(state => state.invalidate);
  const controls = useRef(null);
  const goal = useRef(null);
  const studio = useRef(null);

  useEffect(() => {
    studio.current = createStudio(gl, scene, shadows);
    invalidate();
    return () => studio.current.dispose();
  }, [gl, scene, shadows, invalidate]);

  useEffect(() => {
    const orbit = new OrbitControls(camera, canvas);
    orbit.target.set(0, center, 0);
    orbit.minPolarAngle = Math.PI / 2 - tilt;
    orbit.maxPolarAngle = Math.PI / 2 - tilt;
    orbit.minDistance = distance.min;
    orbit.maxDistance = distance.max;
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
  }, [camera, canvas, invalidate, center, distance, tilt]);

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

    // Que el modelo no se pueda sacar de la pantalla.
    const height = Math.min(range[1], Math.max(range[0], orbit.target.y));
    camera.position.x -= orbit.target.x;
    camera.position.z -= orbit.target.z;
    camera.position.y += height - orbit.target.y;
    orbit.target.set(0, height, 0);

    studio.current?.update(camera, orbit.target);
  });

  return null;
}

const shortestTurn = (angle) => Math.atan2(Math.sin(angle), Math.cos(angle));
