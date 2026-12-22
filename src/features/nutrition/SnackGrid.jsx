import { CheckIcon } from '../../shared/ui/icons';
import { snackOptions } from './data/meals';

export default function SnackGrid({ isTraining, selected, onToggle }) {
  return (
    <div>
      <p className="text-small text-muted mb-2">{selected.length} de 2 elegidos</p>
      <div className="grid grid-cols-2 gap-2">
        {snackOptions.map(snack => {
          const isPicked = selected.includes(snack.id);
          return (
            <button
              key={snack.id}
              type="button"
              aria-pressed={isPicked}
              disabled={!isTraining && snack.disableOnRest && !isPicked}
              onClick={() => onToggle(snack.id)}
              className={`flex flex-col rounded-control border-2 p-3 text-left disabled:opacity-40 ${
                isPicked ? 'border-accent-text' : 'border-line'
              }`}
            >
              <span className="flex min-h-6 w-full items-center justify-between text-small font-semibold text-muted">
                {snack.id}
                {isPicked && <span className="text-accent-text"><CheckIcon size={20} /></span>}
              </span>
              <span className="block text-small font-semibold">{snack.name}</span>
              <span className="block text-label text-muted mt-0.5">{snack.detail}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
