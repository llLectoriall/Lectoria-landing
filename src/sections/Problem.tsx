import { BookX, Clock, HelpCircle, Smartphone } from 'lucide-react';

import { problems } from '@/content/landing';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './Problem.css';

const icons = [Clock, Smartphone, BookX, HelpCircle];

export function Problem() {
  return (
    <section className="section problem">
      <div className="container">
        <SectionHeading
          eyebrow="Te entendemos"
          title={
            <>
              Sabes que leer es importante, pero <span className="highlight">no es fácil</span>
            </>
          }
          description="Antes de diseñar Lectoria conversamos con familias y especialistas. Estos son los obstáculos que más se repitieron."
        />
        <div className="problem__grid">
          {problems.map((problem, index) => {
            const Icon = icons[index] ?? HelpCircle;
            return (
              <Reveal key={problem.title} delay={index * 90}>
                <article className="card problem__card">
                  <span className="problem__icon">
                    <Icon size={24} />
                  </span>
                  <h3>{problem.title}</h3>
                  <p>{problem.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
