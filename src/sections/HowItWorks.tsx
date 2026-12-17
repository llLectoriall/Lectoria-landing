import { steps } from '@/content/landing';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './HowItWorks.css';

export function HowItWorks() {
  return (
    <section id="como-funciona" className="section how">
      <div className="container">
        <SectionHeading
          eyebrow="Cómo funciona"
          title={
            <>
              Tres pasos para que lea <span className="highlight">por gusto</span>
            </>
          }
          description="Lectoria acompaña a tu hijo de principio a fin, y tú decides cuánto quieres participar."
        />
        <ol className="how__steps">
          {steps.map((step, index) => (
            <li key={step.title}>
              <Reveal delay={index * 120}>
                <div className="how__step">
                  <span className="how__number">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
