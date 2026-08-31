type IconProps = {
  size?: number;
  className?: string;
};

/** Minimal, hand-drawn social glyphs — lucide-react no longer ships brand icons. */

export function InstagramIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M13.8 9.2h1.6V6.6h-1.9c-1.9 0-2.9 1.1-2.9 2.9v1.4H9v2.6h1.6V19h2.7v-5.5h1.9l.4-2.6h-2.3V9.9c0-.5.2-.7.5-.7Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TiktokIcon({ size = 16, className }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className={className}>
      <path d="M14 4v9.6a3 3 0 1 1-2.4-2.94" />
      <path d="M14 4c.4 2.2 2 3.7 4 4" strokeLinecap="round" />
    </svg>
  );
}
