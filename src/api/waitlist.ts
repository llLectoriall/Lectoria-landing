import type { WaitlistEntry } from '@/domain/waitlist';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export class WaitlistError extends Error {}

/**
 * Guarda a una familia en la lista de espera (tabla `waitlist` de Supabase).
 * Sin las variables de Supabase, en desarrollo solo simula el envío para poder probar el formulario.
 */
export async function joinWaitlist(entry: WaitlistEntry): Promise<void> {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    if (import.meta.env.DEV) {
      console.info('[waitlist] Supabase no está configurado; envío simulado:', entry.email);
      await new Promise((resolve) => setTimeout(resolve, 600));
      return;
    }
    throw new WaitlistError('La lista de espera todavía no está disponible.');
  }

  const response = await fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
    method: 'POST',
    headers: {
      // Las claves publicables de Supabase van solo en `apikey`, no como token Bearer.
      apikey: SUPABASE_KEY,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({
      name: entry.name.trim(),
      email: entry.email.trim().toLowerCase(),
      age_range: entry.ageRange,
    }),
  });

  // 409: el correo ya estaba registrado, lo tratamos como éxito.
  if (!response.ok && response.status !== 409) {
    throw new WaitlistError('No pudimos guardar tus datos. Inténtalo de nuevo en un momento.');
  }
}
