import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Waitlist } from '@/sections/Waitlist';

vi.mock('@/api/waitlist', () => ({
  joinWaitlist: vi.fn().mockResolvedValue(undefined),
  WaitlistError: class extends Error {},
}));

describe('Waitlist', () => {
  it('shows errors when the form is empty', () => {
    render(<Waitlist />);
    fireEvent.click(screen.getByRole('button', { name: /unirme a la lista/i }));
    expect(screen.getByText('Escribe tu nombre.')).toBeInTheDocument();
    expect(screen.getByText('Escribe un correo válido.')).toBeInTheDocument();
  });

  it('confirms the signup when the form is valid', async () => {
    render(<Waitlist />);
    fireEvent.change(screen.getByLabelText('Tu nombre'), { target: { value: 'Ana Torres' } });
    fireEvent.change(screen.getByLabelText('Tu correo'), { target: { value: 'ana@correo.com' } });
    fireEvent.click(screen.getByLabelText('7 a 9 años'));
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(screen.getByRole('button', { name: /unirme a la lista/i }));

    expect(await screen.findByText('¡Listo, Ana!')).toBeInTheDocument();
  });
});
