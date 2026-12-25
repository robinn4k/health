import { useMemo } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import MotionStage from './MotionStage';
import { STRETCH_MOVES } from './stretchMoves';

const TOKENS = ['--body-rest', '--body-bone', '--level-0', '--level-1', '--level-3', '--surface', '--text'];
const loadMovingBody = () => import('./MotionScene');

// Un estiramiento en 3D, con sus músculos en rojo mientras se estiran.
export default function StretchDemo({ stretch }) {
  const { id, name, muscles } = stretch;
  const tokens = useThemeColors(TOKENS);
  const colors = useMemo(() => {
    const [resto, hueso, muscle, relaxed, tense, props, rope] = tokens;
    return { resto, hueso, muscle, relaxed, tense, props, rope };
  }, [tokens]);

  return (
    <MotionStage
      load={loadMovingBody}
      name="el cuerpo"
      label={`${name}, en 3D. Los pasos están encima.`}
      caption="Va acelerado: al hacerlo, mantén la postura el tiempo que pone arriba."
      className="h-80"
    >
      {({ Scene, parts }, isPlaying) => (
        <Scene parts={parts} colors={colors} move={STRETCH_MOVES[id]} muscles={muscles} isPlaying={isPlaying} />
      )}
    </MotionStage>
  );
}
