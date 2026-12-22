const VARIANTS = {
  primary: 'bg-plate text-on-plate',
  accent: 'bg-accent text-on-accent',
  secondary: 'bg-surface text-text',
  outline: 'border-2 border-current',
  quiet: 'text-muted underline underline-offset-4',
};

const SIZES = {
  md: 'min-h-11 px-4 rounded-control text-body font-semibold',
  lg: 'min-h-16 px-6 rounded-full font-display text-title',
};

export default function Button({ variant = 'secondary', size = 'md', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center gap-2 transition-transform active:scale-[0.98] disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}

export function IconButton({ label, icon: Icon, className = 'bg-surface text-text', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`size-11 shrink-0 rounded-full grid place-items-center ${className}`}
      {...props}
    >
      <Icon size={22} />
    </button>
  );
}
