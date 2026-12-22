import { GOLD } from './palettes';

export default function ScreenHeader({ eyebrow, title, palette = GOLD, lineColor = palette.accent, titleClassName, gradient, children }) {
  return (
    <div className="px-5 pt-5 pb-6 relative">
      <div
        className="absolute bottom-0 left-5 right-5 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${lineColor}, transparent)` }}
      />
      {eyebrow && (
        <p
          className="font-mono text-[10px] font-semibold tracking-[4px] uppercase animate-slide-up"
          style={{ color: palette.accent, animationDelay: '0.1s' }}
        >
          {eyebrow}
        </p>
      )}
      <h1
        className={`font-display font-extrabold leading-tight animate-slide-up ${titleClassName}`}
        style={{
          background: gradient,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          animationDelay: eyebrow ? '0.2s' : '0.1s',
        }}
      >
        {title}
      </h1>
      {children}
    </div>
  );
}
