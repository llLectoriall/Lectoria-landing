import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import App from '@/App';

describe('App', () => {
  it('shows the hero headline and the main sections', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Leer también es una aventura');
    expect(screen.getByRole('heading', { name: /tres pasos/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /acompáñalo/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /menos que un libro/i })).toBeInTheDocument();
  });

  it('links the call to action to the waitlist', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: 'Quiero acceso anticipado' })).toHaveAttribute('href', '#lista-de-espera');
  });
});
