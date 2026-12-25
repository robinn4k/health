import { useMemo } from 'react';
import { getExerciseLevels } from './exercises';
import MotionDemo from './model/MotionDemo';
import { EXERCISE_MOVES } from './model/exerciseMoves';

export const hasMotion = (id) => id in EXERCISE_MOVES;

// Un ejercicio del catálogo hecho por el cuerpo en 3D. Solo si `hasMotion`.
export default function ExerciseMotion({ exercise }) {
  const { id, name, secondary } = exercise;
  const levels = useMemo(() => getExerciseLevels(exercise), [exercise]);
  const caption = secondary.length > 0
    ? 'En rojo, el músculo principal. Más claros, los que ayudan.'
    : 'En rojo, el músculo que trabaja.';

  return <MotionDemo name={name} move={EXERCISE_MOVES[id]} levels={levels} caption={caption} />;
}
