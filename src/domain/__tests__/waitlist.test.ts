import { describe, expect, it } from 'vitest';

import { validateWaitlist, type WaitlistEntry } from '@/domain/waitlist';

const valid: WaitlistEntry = { name: 'Ana', email: 'ana@correo.com', ageRange: '7 a 9 años', consent: true };

describe('validateWaitlist', () => {
  it('accepts a complete entry', () => {
    expect(validateWaitlist(valid)).toEqual({});
  });

  it('rejects a malformed email', () => {
    expect(validateWaitlist({ ...valid, email: 'ana@correo' }).email).toBeDefined();
  });

  it('asks for every missing field', () => {
    const errors = validateWaitlist({ name: ' ', email: '', ageRange: '', consent: false });
    expect(Object.keys(errors).sort()).toEqual(['ageRange', 'consent', 'email', 'name']);
  });
});
