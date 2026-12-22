import { useState } from 'react';
import Button from './Button';
import { GOLD } from './palettes';

export default function NoteField({ note, onChange, palette = GOLD }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        palette={note ? palette : undefined}
        onClick={() => setIsOpen(!isOpen)}
        className="w-full mt-3 py-2 font-medium flex items-center justify-center gap-2 min-h-[40px]"
      >
        ✏️ {note ? 'NOTA' : 'AÑADIR NOTA'}
      </Button>
      {isOpen && (
        <textarea
          value={note}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Escribe una nota..."
          rows={2}
          className="w-full mt-2 px-3.5 py-3 rounded-xl border text-[13px] leading-relaxed resize-none outline-none transition-colors duration-200"
          style={{
            background: 'var(--card)',
            borderColor: palette.border,
            color: 'var(--text)',
            fontFamily: 'Outfit, sans-serif',
          }}
        />
      )}
    </>
  );
}
