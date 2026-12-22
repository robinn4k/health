import SegmentedToggle from '../../shared/ui/SegmentedToggle';

const OPTIONS = [
  { value: true, label: 'Día de entreno' },
  { value: false, label: 'Día de descanso' },
];

export default function DayToggle({ isTraining, setIsTraining }) {
  return (
    <>
      <SegmentedToggle label="Tipo de día" options={OPTIONS} value={isTraining} onChange={setIsTraining} />
      <p className="text-small text-muted mt-2">
        {isTraining ? 'Todas las comidas y 2 snacks.' : 'Sin snack C ni pre-sueño (−400 kcal).'}
      </p>
    </>
  );
}
