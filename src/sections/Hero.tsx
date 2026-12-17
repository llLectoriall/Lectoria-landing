import { BadgeCheck, Flame, Sparkles, Star } from 'lucide-react';

import { Button } from '@/ui/Button';
import { Cloud, Sparkle, Wave } from '@/ui/Decor';
import { Tori } from '@/ui/Tori';

import { PhoneMockup } from './PhoneMockup';
import './Hero.css';

export function Hero() {
  return (
    <section id="inicio" className="hero">
      <Cloud className="hero__cloud hero__cloud--1" />
      <Cloud className="hero__cloud hero__cloud--2" />
      <Cloud className="hero__cloud hero__cloud--3" />
      <Sparkle className="hero__sparkle hero__sparkle--1" />
      <Sparkle className="hero__sparkle hero__sparkle--2" />
      <Sparkle className="hero__sparkle hero__sparkle--3" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__badge">
            <Sparkles size={16} /> Para niños de 5 a 12 años
          </span>
          <h1>
            Leer también es una <span className="highlight">aventura</span>
          </h1>
          <p className="hero__lead">
            Lectoria ayuda a tu hijo a enamorarse de los libros con historias a su medida, juegos que premian lo que
            entiende y Tori, una guía con inteligencia artificial. Tú sigues su progreso sin tener que insistir.
          </p>
          <div className="hero__actions">
            <Button href="#lista-de-espera" variant="sun" size="lg">
              Quiero acceso anticipado
            </Button>
            <Button href="#como-funciona" variant="ghost" size="lg">
              Ver cómo funciona
            </Button>
          </div>
          <ul className="hero__trust">
            <li>
              <BadgeCheck size={18} /> Libros legales y revisados
            </li>
            <li>
              <BadgeCheck size={18} /> Control de tiempo de pantalla
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__blob" />
          <PhoneMockup />
          <div className="hero__chip hero__chip--streak float">
            <Flame size={18} /> Racha de 7 días
          </div>
          <div className="hero__chip hero__chip--points float">
            <Star size={18} /> +50 puntos
          </div>
          <div className="hero__chip hero__chip--comprehension float">
            <span>Comprensión</span>
            <strong>88%</strong>
          </div>
          <Tori size={150} waving className="hero__tori float" />
        </div>
      </div>
      <Wave className="hero__wave" />
    </section>
  );
}
