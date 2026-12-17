interface ToriProps {
  size?: number;
  waving?: boolean;
  className?: string;
}

/** Tori, la mascota guía de Lectoria: una búho exploradora con lentes de aventura. */
export function Tori({ size = 220, waving = false, className }: ToriProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 200 200"
      role="img"
      aria-label="Tori, la búho guía de Lectoria"
    >
      <ellipse cx="100" cy="188" rx="56" ry="8" fill="#191a27" opacity="0.08" />
      {/* Cuerpo */}
      <path d="M40 112c0-42 26-72 60-72s60 30 60 72c0 40-26 70-60 70s-60-30-60-70z" fill="#38bdf8" />
      <path d="M62 126c0-22 17-38 38-38s38 16 38 38-17 50-38 50-38-28-38-50z" fill="#e0f2fe" />
      {/* Plumas del pecho */}
      <path d="M86 130q6 6 12 0M102 130q6 6 12 0M94 146q6 6 12 0" stroke="#7dd3fc" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* Orejitas */}
      <path d="M52 62 44 30l30 20z" fill="#0ea5e9" />
      <path d="M148 62l8-32-30 20z" fill="#0ea5e9" />
      {/* Lentes de exploradora */}
      <path d="M58 70h84" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
      <circle cx="78" cy="84" r="22" fill="#fff" stroke="#f59e0b" strokeWidth="7" />
      <circle cx="122" cy="84" r="22" fill="#fff" stroke="#f59e0b" strokeWidth="7" />
      <circle cx="81" cy="86" r="9" fill="#191a27" />
      <circle cx="119" cy="86" r="9" fill="#191a27" />
      <circle cx="84" cy="82" r="3" fill="#fff" />
      <circle cx="122" cy="82" r="3" fill="#fff" />
      {/* Pico */}
      <path d="M93 104h14l-7 11z" fill="#f59e0b" />
      {/* Mejillas */}
      <circle cx="62" cy="108" r="6" fill="#fda4af" opacity="0.7" />
      <circle cx="138" cy="108" r="6" fill="#fda4af" opacity="0.7" />
      {/* Libro */}
      <path d="M66 150c12-6 24-6 34 0v24c-10-6-22-6-34 0z" fill="#fff" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
      <path d="M134 150c-12-6-24-6-34 0v24c10-6 22-6 34 0z" fill="#fef3c7" stroke="#0369a1" strokeWidth="3" strokeLinejoin="round" />
      {/* Alas */}
      <path d="M44 120c-10 10-12 26-4 36 8-4 18-14 22-26z" fill="#0ea5e9" />
      {waving ? (
        <path className="tori-wing" d="M156 116c14-8 22-24 20-38-10 2-22 12-28 24z" fill="#0ea5e9" />
      ) : (
        <path d="M156 120c10 10 12 26 4 36-8-4-18-14-22-26z" fill="#0ea5e9" />
      )}
      {/* Patitas */}
      <path d="M84 180v6M92 180v6M108 180v6M116 180v6" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
