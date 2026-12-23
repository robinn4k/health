export default function BottomNav({ tabs, activeId, onChange }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 h-nav border-t border-line bg-bg wide:top-0 wide:right-auto wide:h-auto wide:w-rail wide:border-t-0 wide:border-r">
      <div className="mx-auto flex max-w-app wide:h-full wide:flex-col wide:justify-center wide:gap-3 wide:pl-[env(safe-area-inset-left)]">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-current={id === activeId ? 'page' : undefined}
            onClick={() => onChange(id)}
            className={`flex-1 wide:flex-none h-15 flex flex-col items-center justify-center gap-0.5 text-label font-semibold ${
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
