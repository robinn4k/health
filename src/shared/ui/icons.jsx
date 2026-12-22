function Icon({ size = 24, strokeWidth = 2, children }) {
  return (
    <svg
      viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor"
      strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const TodayIcon = (p) => <Icon {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Icon>;
export const WorkoutIcon = (p) => <Icon {...p}><path d="M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10" /></Icon>;
export const FoodIcon = (p) => <Icon {...p}><path d="M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 3v18M17 21V3c-1.800 0-3 2.500-3 6 0 3 1 5 3 5" /></Icon>;
export const BodyIcon = (p) => <Icon {...p}><circle cx="12" cy="5" r="2.5" /><path d="M5 10.5h14M12 10.5V15M12 15l-3.500 6M12 15l3.500 6" /></Icon>;
export const SettingsIcon = (p) => <Icon {...p}><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" /></Icon>;
export const ListIcon = (p) => <Icon {...p}><path d="M5 7h14M5 12h14M5 17h14" /></Icon>;
export const CheckIcon = (p) => <Icon {...p}><path d="M5 12.500l4.500 4.500L19 7.500" /></Icon>;
export const CloseIcon = (p) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18" /></Icon>;
export const SearchIcon = (p) => <Icon {...p}><circle cx="11" cy="11" r="6" /><path d="M16 16l4 4" /></Icon>;
export const ChevronIcon = (p) => <Icon {...p}><path d="M6 9l6 6 6-6" /></Icon>;
export const PlusIcon = (p) => <Icon {...p}><path d="M12 5v14M5 12h14" /></Icon>;
export const MinusIcon = (p) => <Icon {...p}><path d="M5 12h14" /></Icon>;
