import { useMemo } from 'react';
import { getExerciseLevels } from './exercises';
import MotionDemo from './model/MotionDemo';
import { EXERCISE_MOVES } from './model/exerciseMoves';

export const hasMotion = (id) => id in EXERCISE_MOVES;

// Un ejercicio del catálogo hecho por el cuerpo en 3D. Solo si `hasMotion`.
export default function ExerciseMotion({ exercise }) {
  const { id, name, secondary } = exercise;
  const levels = useMemo(() => getExerciseLevels(exercise), [exercise]);
  const move = EXERCISE_MOVES[id];
  const caption = [
    secondary.length > 0 ? 'En rojo, el músculo principal. Más claros, los que ayudan.' : 'En rojo, el músculo que trabaja.',
    move.isHold && 'Va acelerado: aguanta la postura el tiempo marcado.',
    move.eachSide && 'Luego, el otro lado.',
  ].filter(Boolean).join(' ');

  return <MotionDemo name={name} move={move} levels={levels} caption={caption} />;
}
