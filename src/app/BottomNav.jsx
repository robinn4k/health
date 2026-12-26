export default function BottomNav({ tabs, activeId, onChange }) {
  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-nav bg-linear-to-t from-bg to-transparent px-5 pt-1.5 wide:pointer-events-auto wide:bg-none wide:bg-bg wide:p-0 wide:top-0 wide:right-auto wide:h-auto wide:w-rail wide:border-r wide:border-line">
      <div className="pointer-events-auto mx-auto flex max-w-sm rounded-full bg-surface/85 p-1 shadow-lg backdrop-blur-xl wide:h-full wide:max-w-none wide:rounded-none wide:bg-transparent wide:p-1 wide:shadow-none wide:backdrop-blur-none wide:flex-col wide:justify-center wide:gap-3 wide:pl-[env(safe-area-inset-left)]">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            aria-current={id === activeId ? 'page' : undefined}
            onClick={() => onChange(id)}
            className={`flex-1 wide:flex-none h-13 wide:h-15 flex flex-col items-center justify-center rounded-full text-label leading-tight font-semibold wide:rounded-control ${
              id === activeId ? 'bg-fill text-accent-text' : ''
            }`}
          >
            <Icon size={24} />
            {label}
          </button>
        ))}
      </div>
    </nav>
  );
}
