interface IconProps {
  className?: string;
}

export function CandyCaneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <path
        d="M11 28V12a6 6 0 0 1 12 0v2"
        fill="none"
        stroke="var(--winter-cream)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M11 28V12a6 6 0 0 1 12 0v2"
        fill="none"
        stroke="var(--winter-red)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="3.5 4.5"
      />
    </svg>
  );
}

export function SwirlLollipopIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <line x1="16" y1="19" x2="16" y2="30" stroke="var(--winter-cream)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="16" cy="12" r="8" fill="var(--winter-red)" />
      <path
        d="M16 12a2 2 0 0 1 2 2 3.5 3.5 0 0 1-3.5 3.5A5 5 0 0 1 9.5 12.5 6.5 6.5 0 0 1 16 6a7.5 7.5 0 0 1 7.5 7.5"
        fill="none"
        stroke="var(--winter-cream)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function GingerbreadIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <circle cx="16" cy="8" r="4.5" fill="var(--winter-gold)" />
      <path
        d="M8 14h16a2 2 0 0 1 0 4h-3v9a2 2 0 0 1-4 0v-4h-2v4a2 2 0 0 1-4 0v-9H8a2 2 0 0 1 0-4z"
        fill="var(--winter-gold)"
      />
      <circle cx="14.3" cy="7.5" r="0.8" fill="var(--winter-cream)" />
      <circle cx="17.7" cy="7.5" r="0.8" fill="var(--winter-cream)" />
      <path d="M14 10q2 1.4 4 0" fill="none" stroke="var(--winter-cream)" strokeWidth="1" strokeLinecap="round" />
      <circle cx="16" cy="16.5" r="1" fill="var(--winter-red)" />
      <circle cx="16" cy="19.8" r="1" fill="var(--winter-lime)" />
    </svg>
  );
}

export function MiniTreeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <rect x="14" y="24" width="4" height="5" rx="1" fill="var(--winter-gold)" />
      <polygon points="16,5 7,17 25,17" fill="var(--winter-green)" />
      <polygon points="16,11 5,24 27,24" fill="var(--winter-green)" />
      <circle cx="16" cy="4.5" r="1.6" fill="var(--winter-gold)" />
      <circle cx="13" cy="14" r="1.2" fill="var(--winter-red)" />
      <circle cx="19" cy="19" r="1.2" fill="var(--winter-lime)" />
      <circle cx="12" cy="21" r="1.2" fill="var(--winter-gold)" />
    </svg>
  );
}

export function OrnamentIcon({
  variant = "gold",
  className = "",
}: IconProps & { variant?: "red" | "gold" | "lime" }) {
  const fill =
    variant === "red"
      ? "var(--winter-red)"
      : variant === "lime"
        ? "var(--winter-lime)"
        : "var(--winter-gold)";
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <line x1="16" y1="2" x2="16" y2="7" stroke="var(--winter-gold)" strokeWidth="1.5" />
      <rect x="13" y="7" width="6" height="3" rx="1" fill="var(--winter-gold)" />
      <circle cx="16" cy="19" r="9" fill={fill} />
      <ellipse cx="13" cy="15.5" rx="2.2" ry="3.4" fill="var(--winter-cream)" opacity="0.45" />
    </svg>
  );
}

export function StarIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={`winter-icon ${className}`} aria-hidden="true">
      <path
        d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4Z"
        fill="var(--winter-gold)"
      />
    </svg>
  );
}

export function WrappedGiftIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <rect x="6" y="13" width="20" height="14" rx="2" fill="var(--winter-red)" />
      <rect x="5" y="10" width="22" height="4" rx="1.2" fill="var(--winter-gold)" />
      <rect x="14.5" y="10" width="3" height="17" fill="var(--winter-cream)" opacity="0.85" />
      <path
        d="M16 10c-2-3.5-5.5-3.5-5.5-1s3.5 1 5.5 1zm0 0c2-3.5 5.5-3.5 5.5-1s-3.5 1-5.5 1z"
        fill="none"
        stroke="var(--winter-gold)"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function HollyIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <path d="M16 16c-5-6-10-4-11 0 4 2 7 4 11 0z" fill="var(--winter-green)" />
      <path d="M16 16c5-6 10-4 11 0-4 2-7 4-11 0z" fill="var(--winter-green)" />
      <circle cx="14" cy="17" r="2.1" fill="var(--winter-red)" />
      <circle cx="18" cy="17" r="2.1" fill="var(--winter-red)" />
      <circle cx="16" cy="14.2" r="2.1" fill="var(--winter-red)" />
    </svg>
  );
}

export function StockingIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <path
        d="M11 8h10v11c0 3-2 5-5 6l-4 1.5a3.2 3.2 0 0 1-2-6l1-.5V8z"
        fill="var(--winter-red)"
      />
      <rect x="9.5" y="5" width="13" height="4.5" rx="1.8" fill="var(--winter-cream)" />
    </svg>
  );
}

export function BellIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <path
        d="M16 5a7 7 0 0 0-7 7v6l-2.5 3.5h19L23 18v-6a7 7 0 0 0-7-7z"
        fill="var(--winter-gold)"
      />
      <circle cx="16" cy="24.5" r="2.2" fill="var(--winter-red)" />
    </svg>
  );
}

export function SnowflakeIcon({
  variant = 0,
  className = "",
}: IconProps & { variant?: 0 | 1 }) {
  return (
    <svg viewBox="0 0 24 24" className={`winter-icon ${className}`} aria-hidden="true">
      <g stroke="var(--winter-snow)" strokeWidth="1.6" strokeLinecap="round" fill="none">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="4.9" y1="4.9" x2="19.1" y2="19.1" />
        <line x1="19.1" y1="4.9" x2="4.9" y2="19.1" />
        {variant === 1 && <circle cx="12" cy="12" r="3" />}
      </g>
    </svg>
  );
}

export function MittenIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={`winter-icon ${className}`} aria-hidden="true">
      <path
        d="M11 10a5 5 0 0 1 10 0v7l2.5-1.5a2 2 0 0 1 2 3.4L21 22v2H11V10z"
        fill="var(--winter-red)"
      />
      <rect x="10" y="23" width="12" height="4" rx="1.5" fill="var(--winter-cream)" />
    </svg>
  );
}
