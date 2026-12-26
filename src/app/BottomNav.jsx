export default function BottomNav({ tabs, activeId, onChange }) {
  const index = tabs.findIndex(t => t.id === activeId);
  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-nav px-5 pt-1.5 wide:pointer-events-auto wide:top-0 wide:right-auto wide:h-auto wide:w-rail wide:p-0">
      <div className="pointer-events-auto mx-auto max-w-sm rounded-full p-1 glass-float wide:absolute wide:inset-y-3 wide:right-0 wide:left-[calc(env(safe-area-inset-left)+8px)] wide:rounded-card">
        <div className="relative flex wide:h-full wide:flex-col wide:justify-center wide:gap-3">
          {/* La burbuja se desliza hasta la pestaña elegida. */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-fill glass-rim transition-transform duration-400 ease-liquid wide:hidden"
            style={{ width: `${100 / tabs.length}%`, transform: `translateX(${index * 100}%)` }}
          />
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              aria-current={id === activeId ? 'page' : undefined}
              onClick={() => onChange(id)}
              className={`relative flex h-13 flex-1 flex-col items-center justify-center rounded-full text-label leading-tight font-semibold wide:h-15 wide:flex-none wide:rounded-control ${
                id === activeId ? 'text-accent-text wide:bg-fill' : ''
              }`}
            >
              <Icon size={24} />
              {label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
