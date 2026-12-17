export type AuthCallbackStatus = 'confirmed' | 'expired' | 'failed';

/**
 * Lee el resultado que Supabase deja en la URL al volver del enlace del correo.
 * Los errores llegan en el hash (#error=...&error_code=otp_expired) o en la query.
 */
export function readAuthCallback(hash: string, search: string): AuthCallbackStatus {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  new URLSearchParams(search).forEach((value, key) => {
    if (!params.has(key)) params.set(key, value);
  });
  const code = params.get('error_code');
  if (code === 'otp_expired') return 'expired';
  if (params.has('error') || code) return 'failed';
  return 'confirmed';
}
