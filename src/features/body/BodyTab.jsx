import { useState } from 'react';
import SegmentedToggle from '../../shared/ui/SegmentedToggle';
import { addExercise } from '../routine/routine';
import { preloadImages } from '../workout/ExerciseImage';
import ExerciseCatalog from './ExerciseCatalog';
import { getExercise } from './exercises';
import MySets from './MySets';
import Relief from './Relief';
import StretchCatalog from './StretchCatalog';

const VIEWS = [
  { value: 'exercises', label: 'Ejercicios' },
  { value: 'stretches', label: 'Estirar' },
  { value: 'relief', label: 'Aliviar' },
  { value: 'sets', label: 'Mis series' },
];

export default function BodyTab({ workout, routine, settings, initialView = 'exercises', goTo }) {
  const [view, setView] = useState(initialView);

  function handleAdd(dayId, id) {
    routine.change(r => addExercise(r, dayId, id));
    preloadImages([getExercise(id)]);
  }

  return (
    <div className="px-5 pt-4 pb-6">
      <h1 className="font-display text-hero mb-4">Cuerpo</h1>
      <SegmentedToggle label="Qué ver" options={VIEWS} value={view} onChange={setView} />
      <div className="mt-4">
        {view === 'exercises' && <ExerciseCatalog days={routine.days} onAdd={handleAdd} />}
        {view === 'stretches' && <StretchCatalog />}
        {view === 'relief' && <Relief />}
        {view === 'sets' && <MySets workout={workout} days={routine.days} settings={settings} goTo={goTo} />}
      </div>

      <p className="text-label text-muted mt-4">
        Modelo 3D adaptado de <Link href="https://github.com/Charleeh/ecorche">Écorché</Link>, <Link href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</Link>.
        Basado en BodyParts3D, © The Database Center for Life Science, CC BY 4.0, y Z-Anatomy, de Gauthier Kervyn, CC BY-SA 4.0.
        Otros nombres de los ejercicios: <Link href="https://movekit.com">MoveKit</Link>, <Link href="https://creativecommons.org/licenses/by/4.0/deed.es">CC BY 4.0</Link>.
      </p>
    </div>
  );
}

function Link(props) {
  return <a target="_blank" rel="noreferrer" className="inline-block py-3.5 underline" {...props} />;
}
