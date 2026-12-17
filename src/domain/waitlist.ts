export const ageRanges = ['5 a 6 años', '7 a 9 años', '10 a 12 años'] as const;

export type AgeRange = (typeof ageRanges)[number];

export interface WaitlistEntry {
  name: string;
  email: string;
  ageRange: AgeRange | '';
  consent: boolean;
}

export type WaitlistErrors = Partial<Record<keyof WaitlistEntry, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateWaitlist(entry: WaitlistEntry): WaitlistErrors {
  const errors: WaitlistErrors = {};
  if (entry.name.trim().length < 2) errors.name = 'Escribe tu nombre.';
  if (!EMAIL_PATTERN.test(entry.email.trim())) errors.email = 'Escribe un correo válido.';
  if (!entry.ageRange) errors.ageRange = 'Elige la edad de tu hijo.';
  if (!entry.consent) errors.consent = 'Necesitamos tu permiso para escribirte.';
  return errors;
}
