// Hoja que sube desde abajo y ocupa toda la pantalla.
export default function BottomSheet({ eyebrow, title, onClose, children }) {
  return (
    <div className="recipe-overlay safe-top safe-bottom">
      <div className="max-w-[640px] mx-auto">
        <div className="px-5 pt-4 pb-3 flex items-center justify-between">
          <div>
            <p className="font-mono text-[11px] font-semibold tracking-[3px] uppercase" style={{ color: 'var(--gold)' }}>
              {eyebrow}
            </p>
            <h2 className="font-display text-[24px] font-bold leading-tight mt-0.5">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-11 h-11 rounded-xl flex items-center justify-center border text-base"
            style={{ background: 'var(--card)', borderColor: 'var(--border)', color: 'var(--text2)' }}
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
