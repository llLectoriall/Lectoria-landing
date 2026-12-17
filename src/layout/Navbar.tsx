import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import { navLinks } from '@/content/landing';
import { Button } from '@/ui/Button';
import { Logo } from '@/ui/Logo';

import './Navbar.css';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''} ${open ? 'navbar--open' : ''}`}>
      <div className="container navbar__inner">
        <a href="#inicio" className="navbar__brand" onClick={close} aria-label="Lectoria, ir al inicio">
          <Logo />
        </a>
        <nav id="menu-principal" className="navbar__links" aria-label="Principal">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <Button href="#lista-de-espera" variant="sun" className="navbar__cta" onClick={close}>
            Unirme a la lista
          </Button>
        </nav>
        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
    </header>
  );
}
