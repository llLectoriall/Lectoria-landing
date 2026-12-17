interface DecorProps {
  className?: string;
}

export function Cloud({ className }: DecorProps) {
  return (
    <svg className={className} viewBox="0 0 120 60" aria-hidden="true">
      <path d="M28 52a20 20 0 0 1-2-40 26 26 0 0 1 48-4 20 20 0 0 1 30 18 14 14 0 0 1-2 26z" fill="#fff" />
    </svg>
  );
}

export function Sparkle({ className }: DecorProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="currentColor" />
    </svg>
  );
}

export function Wave({ className, color = 'var(--color-bg)' }: DecorProps & { color?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 40c240 40 480 40 720 0s480-40 720 0v40H0z" fill={color} />
    </svg>
  );
}
