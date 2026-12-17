import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

import { faqs } from '@/content/landing';
import { SectionHeading } from '@/ui/SectionHeading';

import './Faq.css';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="preguntas" className="section faq">
      <div className="container faq__inner">
        <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que suelen preguntarnos" />
        <div className="faq__list">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            const panelId = `${baseId}-panel-${index}`;
            return (
              <div key={faq.question} className={`faq__item ${open ? 'faq__item--open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {faq.question}
                    <ChevronDown size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} className="faq__answer" hidden={!open}>
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
