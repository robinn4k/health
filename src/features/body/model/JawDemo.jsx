import { useMemo, useState } from 'react';
import { useThemeColors } from '../../../shared/hooks/useThemeColors';
import SegmentedToggle from '../../../shared/ui/SegmentedToggle';
import { JAW_MOVES } from './jaw';
import MotionStage from './MotionStage';

const TOKENS = ['--head-bone', '--head-teeth', '--level-1', '--level-3', '--text'];
const OPTIONS = Object.entries(JAW_MOVES).map(([value, { label }]) => ({ value, label }));
const loadJaw = () => import('./JawScene');

// La mandíbula en 3D.
export default function JawDemo() {
  const [move, setMove] = useState('soltar');
  const tokens = useThemeColors(TOKENS);
  const colors = useMemo(() => {
    const [bone, teeth, relaxed, tense, finger] = tokens;
    return { bone, teeth, relaxed, tense, finger };
  }, [tokens]);
  const { text } = JAW_MOVES[move];

  return (
    <MotionStage
      load={loadJaw}
      name="la mandíbula"
      label={`Mandíbula en 3D. ${text}`}
      controls={<SegmentedToggle label="Movimiento en 3D" options={OPTIONS} value={move} onChange={setMove} />}
      caption={text}
    >
      {({ Scene, parts }, isPlaying) => <Scene parts={parts} colors={colors} move={move} isPlaying={isPlaying} />}
    </MotionStage>
  );
}
