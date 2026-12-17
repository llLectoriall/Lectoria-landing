import { readAuthCallback } from '@/domain/auth-callback';
import { Button } from '@/ui/Button';
import { Logo } from '@/ui/Logo';
import { Tori } from '@/ui/Tori';

import './AccountConfirmed.css';

const MESSAGES = {
  confirmed: {
    title: '¡Tu correo está confirmado!',
    body: 'Ya puedes volver a la app de Lectoria e iniciar sesión con tu correo y contraseña.',
  },
  expired: {
    title: 'Este enlace ya venció',
    body: 'Si ya habías confirmado tu correo, entra a la app e inicia sesión. Si no, regístrate de nuevo para recibir otro enlace.',
  },
  failed: {
    title: 'No pudimos confirmar tu correo',
    body: 'Vuelve a la app e intenta iniciar sesión. Si no te deja, regístrate de nuevo para recibir otro enlace.',
  },
} as const;

export function AccountConfirmed() {
  const status = readAuthCallback(window.location.hash, window.location.search);
  const message = MESSAGES[status];

  return (
    <main className="confirmed">
      <a href="/" aria-label="Ir al inicio de Lectoria">
        <Logo />
      </a>
      <section className="confirmed__card">
        <Tori size={160} waving={status === 'confirmed'} />
        <h1>{message.title}</h1>
        <p>{message.body}</p>
        <p className="confirmed__hint">Puedes cerrar esta página.</p>
        <Button href="/" variant="ghost">
          Conocer Lectoria
        </Button>
      </section>
    </main>
  );
}
