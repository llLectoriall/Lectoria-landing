import { navLinks } from '@/content/landing';
import { Logo } from '@/ui/Logo';

import './Footer.css';

const YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo light />
          <p>Lectoria convierte la lectura en una aventura que padres e hijos recorren juntos.</p>
        </div>
        <nav aria-label="Secciones" className="footer__links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <p className="footer__note">
          Los libros de Lectoria son de dominio público o tienen licencias abiertas, con el crédito de cada autor.
        </p>
      </div>
      <div className="container footer__bottom">
        <span>© {YEAR} Lectoria. Hecho en Perú.</span>
      </div>
    </footer>
  );
}
