import BottomSheet from '../../shared/ui/BottomSheet';
import ExerciseImage, { ImageCredit } from '../workout/ExerciseImage';
import { FRESH_INJURY } from './data/relief';
import { HOLD, STRETCH_LIST } from './data/stretches';
import JawDemo from './model/JawDemo';
import { Section, Steps } from './sheetParts';

const Warning = ({ children }) => <p className="mt-3 rounded-card bg-surface p-4 text-small font-semibold">{children}</p>;

export default function ReliefSheet({ zone, onClose }) {
  const { id, name, detail, intro, warning, steps, stretches, seekHelp, evidence, sources } = zone;

  return (
    <BottomSheet title={name} onClose={onClose}>
      <p className="text-body text-muted">{detail}</p>
      {intro && <p className="mt-2 text-body">{intro}</p>}
      <Warning>{warning ?? FRESH_INJURY}</Warning>

      {id === 'mandibula' && <Section title="Míralo en 3D"><JawDemo /></Section>}
      <Section title="Qué puedes hacer"><Steps steps={steps} /></Section>

      {stretches.length > 0 && (
        <Section title="Estira">
          <p className="text-small text-muted">{HOLD}</p>
          <ul className="mt-3 grid gap-5">
            {STRETCH_LIST.filter(({ id }) => stretches.includes(id)).map(stretch => (
              <li key={stretch.id} className="flex items-start gap-4">
                <ExerciseImage exercise={stretch} className="w-32 shrink-0" />
                <span>
                  <span className="block text-body font-semibold">{stretch.name}</span>
                  <span className="mt-1 block text-small">{stretch.steps.join(' ')}</span>
                </span>
              </li>
            ))}
          </ul>
          <ImageCredit />
        </Section>
      )}

      <Section title="Cuándo pedir ayuda">
        <ul className="grid gap-3 text-body">
          {seekHelp.map(text => <li key={text} className="border-l-4 border-accent pl-3">{text}</li>)}
        </ul>
      </Section>

      <Section title="En qué se basa">
        {evidence && <p className="mb-2 text-body">{evidence}</p>}
        <ul>
          {sources.map(({ label, url }) => (
            <li key={url}><a href={url} target="_blank" rel="noreferrer" className="inline-block py-2.5 text-body underline">{label}</a></li>
          ))}
        </ul>
      </Section>
    </BottomSheet>
  );
}
