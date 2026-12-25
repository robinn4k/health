import { useMemo } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import MotionStage from './MotionStage';

const TOKENS = ['--body-rest', '--body-bone', '--level-0', '--level-1', '--level-2', '--level-3', '--gear-rubber', '--gear-metal', '--gear-pad', '--gear-plate', '--gear-frame', '--surface', '--shadow-strength'];
const loadMovingBody = () => import('./MotionScene');

// Un estiramiento o un ejercicio en 3D, con sus músculos en rojo.
// move: de stretchMoves.js o exerciseMoves.js. levels: { [músculo]: 3 o 1 }
export default function MotionDemo({ name, move, levels, caption }) {
  const tokens = useThemeColors(TOKENS);
  const colors = useMemo(() => {
    const [resto, hueso, muscle, light, medium, tense, rubber, metal, pad, plate, frame, floor, shadow] = tokens;
    return { resto, hueso, muscle, help: light, relaxed: move.isLift ? medium : light, tense, rubber, metal, pad, plate, frame, floor, shadow: Number(shadow) };
  }, [tokens, move]);

  return (
    <MotionStage load={loadMovingBody} name="el cuerpo" label={`${name}, en 3D.`} caption={caption} className="h-80">
      {({ Scene, parts }, isPlaying) => (
        <Scene parts={parts} colors={colors} move={move} levels={levels} isPlaying={isPlaying} />
      )}
    </MotionStage>
  );
}
