import { Fragment } from 'react';

export default function BottomNav({ tabs, activeId, onChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="max-w-[640px] mx-auto">
        <div
          className="flex mx-3 mb-2 rounded-2xl border overflow-hidden backdrop-blur-xl"
          style={{
            background: 'rgba(15,15,22,0.92)',
            borderColor: 'var(--border)',
            boxShadow: '0 -4px 30px rgba(0,0,0,0.5)',
          }}
        >
          {tabs.map((tab, i) => (
            <Fragment key={tab.id}>
              {i > 0 && <div className="w-px my-3" style={{ background: 'var(--border)' }} />}
              <button
                onClick={() => onChange(tab.id)}
                className="flex-1 py-3.5 flex flex-col items-center gap-1 transition-all duration-300"
                style={{ color: tab.id === activeId ? 'var(--gold)' : 'var(--text3)' }}
              >
                <span className="text-lg">{tab.icon}</span>
                <span className="font-mono text-[10px] font-semibold tracking-wider">{tab.label}</span>
              </button>
            </Fragment>
          ))}
        </div>
      </div>
    </nav>
  );
}
