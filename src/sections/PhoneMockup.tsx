import { BookOpen, Flame, Gamepad2, Home, MessageCircle, Trophy } from 'lucide-react';

import './PhoneMockup.css';

/** Vista previa de la app del niño, dibujada con HTML para que siempre se vea nítida. */
export function PhoneMockup() {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone__notch" />
      <div className="phone__screen">
        <div className="phone__header">
          <div>
            <small>¡Hola de nuevo!</small>
            <strong>Mateo</strong>
          </div>
          <span className="phone__streak">
            <Flame size={14} /> 7
          </span>
        </div>

        <div className="phone__book">
          <div className="phone__cover">
            <BookOpen size={22} />
          </div>
          <div className="phone__book-info">
            <small>Tu libro actual</small>
            <strong>Cuentos de la selva</strong>
            <div className="phone__progress">
              <span style={{ width: '65%' }} />
            </div>
            <small>Capítulo 4 de 7</small>
          </div>
        </div>

        <div className="phone__mission">
          <span className="phone__mission-tag">Misión del día</span>
          <strong>Lee 1 capítulo y responde la trivia</strong>
          <span className="phone__mission-reward">+50 puntos</span>
        </div>

        <div className="phone__chat">
          <span className="phone__avatar">T</span>
          <p>En “El loro pelado” un loro se queda sin plumas. ¿Descubrimos por qué?</p>
        </div>

        <nav className="phone__nav">
          <span className="is-active">
            <Home size={16} />
          </span>
          <span>
            <BookOpen size={16} />
          </span>
          <span>
            <MessageCircle size={16} />
          </span>
          <span>
            <Gamepad2 size={16} />
          </span>
          <span>
            <Trophy size={16} />
          </span>
        </nav>
      </div>
    </div>
  );
}
