import { Quote } from 'lucide-react';

import { insights, research } from '@/content/landing';
import { Reveal } from '@/ui/Reveal';

import './Research.css';

export function Research() {
  return (
    <section className="section research">
      <div className="container">
        <div className="research__panel">
          <div className="research__intro">
            <span className="eyebrow research__eyebrow">Diseñado con familias</span>
            <h2>Lectoria nace de escuchar a padres como tú</h2>
            <p>
              Para diseñarla entrevistamos a familias y a especialistas en psicología infantil, y probamos los prototipos con padres. Cada función responde a algo
              que nos contaron.
            </p>
            <div className="research__stats">
              {research.map((item) => (
                <div key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="research__insights">
            <h3>Lo que más escuchamos</h3>
            {insights.map((insight, index) => (
              <Reveal key={insight} delay={index * 100}>
                <p className="research__insight">
                  <Quote size={20} aria-hidden="true" />
                  {insight}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
