import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Faq } from '@/sections/Faq';

describe('Faq', () => {
  it('opens one answer at a time', () => {
    render(<Faq />);
    const first = screen.getByRole('button', { name: /para qué edades/i });
    const second = screen.getByRole('button', { name: /de dónde vienen los libros/i });
    expect(first).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(second);

    expect(second).toHaveAttribute('aria-expanded', 'true');
    expect(first).toHaveAttribute('aria-expanded', 'false');
  });
});
