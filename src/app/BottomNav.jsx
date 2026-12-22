export default function BottomNav({ tabs, activeId, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 h-nav border-t border-line bg-bg">
      <div className="mx-auto flex max-w-app">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-current={id === activeId ? 'page' : undefined}
            onClick={() => onChange(id)}
            className={`flex-1 h-15 flex flex-col items-center justify-center gap-0.5 text-label font-semibold ${
              id === activeId ? 'text-accent-text' : 'text-muted'
            }`}
          >
            <Icon size={26} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
