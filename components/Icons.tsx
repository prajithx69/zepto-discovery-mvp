type IconProps = { className?: string };

export function BoltIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M13.9 2 4.6 13.4c-.4.5-.1 1.2.6 1.2h4.3l-1.3 7.1c-.1.7.8 1.1 1.2.5l9.2-11.4c.4-.5.1-1.2-.6-1.2h-4.3l1.3-7.1c.1-.7-.8-1.1-1.1-.5Z" />
    </svg>
  );
}

export function ChevronDownIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className={className}
    >
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}

export function WalletIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <rect x="2" y="5" width="20" height="14" rx="3" />
      <rect x="2" y="9" width="20" height="3" fill="#fff" opacity="0.85" />
    </svg>
  );
}

export function AvatarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <circle cx="12" cy="8.5" r="3.8" />
      <path d="M4.5 20.5c0-4 3.4-6.4 7.5-6.4s7.5 2.4 7.5 6.4Z" />
    </svg>
  );
}

export function HeartIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M12 20.5s-7.8-4.8-7.8-10A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.8 2.9c0 5.2-7.8 10-7.8 10Z" />
    </svg>
  );
}

export function ShareIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M8 16 17 7" />
      <path d="M10 7h7v7" />
    </svg>
  );
}

export function HomeIcon({ className, active }: IconProps & { active?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={active ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 11.2 12 4.5l8 6.7V20a.9.9 0 0 1-.9.9h-4.4v-5.4H9.3V21H4.9A.9.9 0 0 1 4 20Z" />
    </svg>
  );
}

export function CartIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 8h12l-1 12H7Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </svg>
  );
}

export function AccountIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="8.5" r="3.6" />
      <path d="M5 20.5c0-3.7 3.1-5.9 7-5.9s7 2.2 7 5.9" />
    </svg>
  );
}

export function SignalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 20 14" fill="currentColor" className={className}>
      <rect x="0" y="9" width="3" height="5" rx="1" />
      <rect x="5" y="6" width="3" height="8" rx="1" />
      <rect x="10" y="3" width="3" height="11" rx="1" />
      <rect x="15" y="0" width="3" height="14" rx="1" />
    </svg>
  );
}
