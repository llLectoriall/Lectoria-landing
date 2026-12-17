import { describe, expect, it } from 'vitest';

import { readAuthCallback } from '../auth-callback';

describe('readAuthCallback', () => {
  it('da por confirmado un enlace sin errores', () => {
    expect(readAuthCallback('#access_token=abc&type=signup', '')).toBe('confirmed');
  });

  it('detecta un enlace vencido', () => {
    expect(readAuthCallback('#error=access_denied&error_code=otp_expired', '')).toBe('expired');
  });

  it('detecta otros errores en la query', () => {
    expect(readAuthCallback('', '?error=server_error&error_description=x')).toBe('failed');
  });
});
