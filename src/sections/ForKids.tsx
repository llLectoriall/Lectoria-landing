import { Flame, Gift, Library, Puzzle } from 'lucide-react';

import { kidFeatures } from '@/content/landing';
import { Sparkle } from '@/ui/Decor';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './ForKids.css';

const icons = { library: Library, puzzle: Puzzle, flame: Flame, gift: Gift } as const;

export function ForKids() {
  return (
    <section id="ninos" className="section kids">
      <Sparkle className="kids__sparkle kids__sparkle--1" />
      <Sparkle className="kids__sparkle kids__sparkle--2" />
      <div className="container">
        <SectionHeading
          eyebrow="Para niños"
          title={
            <>
              Un mundo donde cada página <span className="highlight">suma puntos</span>
            </>
          }
          description="Tomamos lo que les encanta de los videojuegos y lo pusimos al servicio de la lectura."
        />
        <div className="kids__grid">
          {kidFeatures.map((feature, index) => {
            const Icon = icons[feature.icon];
            return (
              <Reveal key={feature.title} delay={index * 90}>
                <article className={`kids__card kids__card--${feature.tone}`}>
                  <span className="kids__icon">
                    <Icon size={30} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="kids__trivia card">
            <div className="kids__trivia-copy">
              <span className="eyebrow">Así se ve una trivia</span>
              <h3>¡Demuestra lo que leíste!</h3>
              <p>
                Preguntas cortas al final de cada capítulo. Si acierta, gana puntos. Si se equivoca, Tori le da una
                pista para volver a intentarlo.
              </p>
            </div>
            <div className="kids__quiz" aria-hidden="true">
              <strong>¿Qué le regalaron las rayas al hombre herido?</strong>
              <span>Un bote para cruzar el río</span>
              <span className="is-correct">Protección en el agua toda la noche</span>
              <span>Un mapa de la selva</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
