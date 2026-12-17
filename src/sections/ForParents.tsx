import { ChartColumn, Clock, Lock, Target } from 'lucide-react';

import { parentFeatures } from '@/content/landing';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './ForParents.css';

const icons = { chart: ChartColumn, target: Target, clock: Clock, lock: Lock } as const;

const week = [
  { day: 'L', minutes: 12 },
  { day: 'M', minutes: 20 },
  { day: 'X', minutes: 9 },
  { day: 'J', minutes: 30 },
  { day: 'V', minutes: 18 },
  { day: 'S', minutes: 25 },
  { day: 'D', minutes: 14 },
];

export function ForParents() {
  const max = Math.max(...week.map((entry) => entry.minutes));
  return (
    <section id="padres" className="section parents">
      <div className="container parents__inner">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Para padres"
            title={
              <>
                Acompáñalo <span className="highlight">sin tener que insistir</span>
              </>
            }
            description="Desde tu zona de padres ves cómo avanza, propones retos y pones las reglas de pantalla. Para tu hijo, en cambio, todo es una aventura."
          />
          <div className="parents__features">
            {parentFeatures.map((feature, index) => {
              const Icon = icons[feature.icon];
              return (
                <Reveal key={feature.title} delay={index * 80}>
                  <article className="parents__feature">
                    <span className="parents__icon">
                      <Icon size={22} />
                    </span>
                    <div>
                      <h3>{feature.title}</h3>
                      <p>{feature.text}</p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal>
          <div className="dashboard card" aria-label="Ejemplo del panel de padres">
            <div className="dashboard__header">
              <div>
                <small>Esta semana</small>
                <h3>Resumen de Mateo</h3>
              </div>
              <span className="dashboard__pin">
                <Lock size={14} /> PIN activo
              </span>
            </div>
            <div className="dashboard__stats">
              <div>
                <strong>128</strong>
                <small>minutos leídos</small>
              </div>
              <div>
                <strong>88%</strong>
                <small>comprensión</small>
              </div>
              <div>
                <strong>2</strong>
                <small>libros terminados</small>
              </div>
            </div>
            <div className="dashboard__chart" role="img" aria-label="Minutos de lectura por día de la semana">
              {week.map((entry) => (
                <div key={entry.day} className="dashboard__bar">
                  <span style={{ height: `${(entry.minutes / max) * 100}%` }} />
                  <small>{entry.day}</small>
                </div>
              ))}
            </div>
            <div className="dashboard__reward">
              <span>🎬</span>
              <div>
                <strong>Salida al cine con palomitas</strong>
                <small>Misión: terminar “Pinocho” antes del viernes</small>
              </div>
              <em>75%</em>
            </div>
            <div className="dashboard__limit">
              <span>Límite diario</span>
              <strong>30 min</strong>
              <span>Descanso nocturno</span>
              <strong>21:00 a 07:00</strong>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
