import { useEffect, useRef } from 'react';
import { IconButton } from './Button';
import { CloseIcon } from './icons';

// Hoja que sube desde abajo. Se cierra con ✕, tocando fuera o con Escape.
export default function BottomSheet({ title, onClose, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      className="mx-auto mb-0 mt-auto w-full max-w-app max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-card bg-bg text-text animate-rise lg:my-auto lg:rounded-card"
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-3 bg-bg px-5 pt-5 pb-3">
        <span aria-hidden="true" className="absolute inset-x-0 top-1.5 mx-auto h-1.25 w-9 rounded-full bg-fill lg:hidden" />
        <h2 className="font-display text-title">{title}</h2>
        <IconButton label="Cerrar" icon={CloseIcon} className="bg-fill text-muted" onClick={onClose} />
      </div>
      <div className="px-5 pb-safe-bottom">{children}</div>
    </dialog>
  );
}
