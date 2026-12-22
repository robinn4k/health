import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { GOLD, REST } from '../../shared/ui/palettes';

const OPTIONS = [
  { value: true, label: '🏋️ ENTRENO', palette: GOLD },
  { value: false, label: '🌙 DESCANSO', palette: REST },
];

export default function DayToggle({ isTraining, setIsTraining }) {
  return (
    <div>
      <div className="px-5 pt-4 pb-1">
        <SegmentedToggle options={OPTIONS} value={isTraining} onChange={setIsTraining} />
      </div>

      <div
        className="mx-5 mt-2.5 mb-1.5 px-4 py-2.5 rounded-xl font-mono text-[11px] font-medium tracking-wide flex items-center gap-2 border transition-all duration-300"
        style={{
          background: isTraining ? 'var(--gold-glow)' : 'var(--rest-bg)',
          color: isTraining ? 'var(--gold)' : 'var(--rest)',
          borderColor: isTraining ? 'rgba(212,175,55,0.1)' : 'rgba(167,139,250,0.1)',
        }}
      >
        <span>{isTraining ? '⚡ Todas las comidas + 2 snacks' : '🌙 Sin snack C ni pre-sueño (−400 kcal)'}</span>
        <span className="ml-auto font-bold text-xs">
          {isTraining ? '2 700 kcal' : '2 300 kcal'}
        </span>
      </div>
    </div>
  );
}
