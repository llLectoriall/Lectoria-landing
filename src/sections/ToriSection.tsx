import { Send } from 'lucide-react';

import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';
import { Tori } from '@/ui/Tori';

import './ToriSection.css';

const conversation = [
  { from: 'tori', text: '¡Hola, Mateo! Soy Tori. ¿Qué palabra o capítulo quieres descubrir hoy?' },
  { from: 'kid', text: 'Tori, ¿qué significa la palabra "brújula"?' },
  {
    from: 'tori',
    text: 'Es un instrumento con una aguja que siempre apunta al norte. ¡Los exploradores la usan para no perderse! ¿Quieres un cuento donde aparezca una?',
  },
] as const;

export function ToriSection() {
  return (
    <section className="section tori">
      <div className="container tori__inner">
        <Reveal className="tori__visual">
          <Tori size={230} waving className="float" />
          <div className="tori__chat card" aria-label="Ejemplo de conversación con Tori">
            {conversation.map((message, index) => (
              <p key={index} className={`tori__bubble tori__bubble--${message.from}`}>
                {message.text}
              </p>
            ))}
            <div className="tori__input" aria-hidden="true">
              <span>Pregúntale lo que quieras a Tori…</span>
              <Send size={16} />
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            eyebrow="Conoce a Tori"
            title={
              <>
                Una guía que <span className="highlight">nunca se cansa</span> de preguntas
              </>
            }
            description="Tori es la búho exploradora de Lectoria. Usa inteligencia artificial para acompañar a tu hijo mientras lee."
          />
          <ul className="tori__list">
            <li>Explica palabras difíciles con ejemplos de su edad.</li>
            <li>Recomienda el siguiente libro según lo que le gustó.</li>
            <li>Da pistas en las trivias en lugar de regalar la respuesta.</li>
            <li>Solo habla de lecturas: nada de temas fuera de lugar ni datos personales.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
