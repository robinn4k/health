const VARIANTS = {
  primary: 'bg-accent text-on-accent glass-rim',
  secondary: 'glass text-text',
  outline: 'glass text-accent-text',
  quiet: 'text-accent-text',
};

const SIZES = {
  md: 'min-h-12 px-4 py-2 text-body font-semibold',
  lg: 'min-h-14 px-6 text-body font-semibold',
};

export default function Button({ variant = 'secondary', size = 'md', className = '', ...props }) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center gap-2 rounded-full transition-transform ease-liquid duration-300 active:scale-[1.03] disabled:opacity-50 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    />
  );
}

export function IconButton({ label, icon: Icon, className = 'glass text-text', ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={`size-11 shrink-0 rounded-full grid place-items-center transition-transform ease-liquid duration-300 active:scale-110 ${className}`}
      {...props}
    >
      <Icon size={22} />
    </button>
  );
}
