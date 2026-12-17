import { Check } from 'lucide-react';

import { plans } from '@/content/landing';
import { Button } from '@/ui/Button';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './Pricing.css';

export function Pricing() {
  return (
    <section id="precios" className="section pricing">
      <div className="container">
        <SectionHeading
          eyebrow="Precios"
          title={
            <>
              Menos que un libro <span className="highlight">al mes</span>
            </>
          }
          description="Empieza gratis y pásate a un plan familiar cuando quieras. Sin contratos: cancelas cuando quieras."
        />
        <div className="pricing__grid">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 100}>
              <article className={`pricing__plan ${plan.highlighted ? 'pricing__plan--featured' : ''}`}>
                {plan.highlighted && <span className="pricing__tag">Recomendado</span>}
                <h3>{plan.name}</h3>
                <p className="pricing__description">{plan.description}</p>
                <p className="pricing__price">
                  <span className="pricing__currency">S/</span>
                  <strong>{plan.price}</strong>
                  <span className="pricing__period">{plan.period}</span>
                </p>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <Check size={18} aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button href="#lista-de-espera" variant={plan.highlighted ? 'sun' : 'ghost'}>
                  {plan.price === '0' ? 'Empezar gratis' : 'Reservar mi lugar'}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="pricing__note">Precios referenciales de lanzamiento en soles peruanos.</p>
      </div>
    </section>
  );
}
