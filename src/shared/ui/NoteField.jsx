import { useState } from 'react';
import Button from './Button';

export default function NoteField({ note, onChange }) {
  const [isOpen, setIsOpen] = useState(Boolean(note));

  if (!isOpen) {
    return <Button variant="outline" className="w-full" onClick={() => setIsOpen(true)}>Añadir nota</Button>;
  }
  return (
    <label className="block">
      <span className="block text-small text-muted mb-1">Nota</span>
      <textarea
        value={note}
        onChange={(e) => onChange(e.target.value)}
        rows={2}
        className="w-full rounded-control border-2 border-line bg-bg p-3 text-body resize-none"
      />
    </label>
  );
}
