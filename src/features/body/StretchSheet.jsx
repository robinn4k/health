import { useMemo } from 'react';
import BottomSheet from '../../shared/ui/BottomSheet';
import ExerciseImage, { ImageCredit } from '../workout/ExerciseImage';
import { HOLD, HOLD_STUDY } from './data/stretches';
import { getExerciseLevels, isOnBack } from './exercises';
import BodyModel from './model/BodyModel';
import StretchDemo, { hasStretchDemo } from './model/StretchDemo';
import { listNames, Section, Steps } from './sheetParts';

export default function StretchSheet({ stretch, onClose }) {
  const { id, name, material, muscles, steps, hold = HOLD } = stretch;
  const levels = useMemo(() => getExerciseLevels({ primary: muscles, secondary: [] }), [muscles]);

  return (
    <BottomSheet title={name} onClose={onClose}>
      <ExerciseImage exercise={stretch} className="mx-auto w-45" />
      <ImageCredit />
      <p className="mt-3 text-small text-muted">{material}</p>
      <p className="mt-2 text-body font-semibold">{hold}</p>

      <Section title="Cómo se hace"><Steps steps={steps} /></Section>

      {hasStretchDemo(id) && <Section title="Míralo en 3D"><StretchDemo stretch={stretch} /></Section>}

      <Section title="Qué estira">
        {!hasStretchDemo(id) && (
          <BodyModel
            label="Cuerpo en 3D con los músculos de este estiramiento. Debajo están sus nombres."
            levels={levels}
            startAngle={isOnBack(muscles[0]) ? Math.PI : 0}
            className="h-80"
          />
        )}
        <p className="mt-4 text-body font-semibold">{listNames(muscles)}</p>
      </Section>

      <Section title="En qué se basa">
        <p className="text-body">
          {HOLD_STUDY.text}{' '}
          <a href={HOLD_STUDY.url} target="_blank" rel="noreferrer" className="inline-block py-2.5 underline">Ver el estudio</a>
        </p>
        <p className="mt-2 text-small text-muted">Para si notas dolor u hormigueo. Si tienes una lesión, pregunta antes a tu fisio.</p>
      </Section>
    </BottomSheet>
  );
}
