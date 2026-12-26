import { useState } from 'react';
import { ChevronIcon } from '../../shared/ui/icons';
import { RELIEF } from './data/relief';
import ReliefSheet from './ReliefSheet';

// «Aliviar»: qué hacer en casa con una zona tensa.
export default function Relief() {
  const [open, setOpen] = useState(null);

  return (
    <>
      <p className="text-body">¿Qué zona notas tensa?</p>
      <p className="mt-1 text-small text-muted">Son cuidados generales para molestias leves. No sustituyen a tu fisio ni a tu médico.</p>
      <ul className="mt-4 rounded-card bg-surface px-4 wide:grid wide:grid-cols-2 wide:gap-x-8">
        {RELIEF.map(zone => (
          <li key={zone.id} className="border-b border-line last:border-b-0">
            <button type="button" onClick={() => setOpen(zone)} className="flex min-h-16 w-full items-center gap-3 py-3 text-left">
              <span className="min-w-0 flex-1">
                <span className="block text-body font-semibold">{zone.name}</span>
                <span className="block text-small text-muted">{zone.detail}</span>
              </span>
              <span className="-rotate-90 text-muted"><ChevronIcon size={20} /></span>
            </button>
          </li>
        ))}
      </ul>
      {open && <ReliefSheet zone={open} onClose={() => setOpen(null)} />}
    </>
  );
}
