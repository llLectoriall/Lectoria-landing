import { BookOpen } from 'lucide-react';

import { books } from '@/content/landing';
import { Reveal } from '@/ui/Reveal';
import { SectionHeading } from '@/ui/SectionHeading';

import './Library.css';

export function Library() {
  return (
    <section className="section library">
      <div className="container">
        <SectionHeading
          eyebrow="La biblioteca"
          title={
            <>
              Clásicos que <span className="highlight">nunca pasan de moda</span>
            </>
          }
          description="Obras de dominio público y cuentos ilustrados con licencias abiertas, revisados y ordenados por edad. Algunos de los títulos que tendrás:"
        />
        <div className="library__shelf">
          {books.map((book, index) => (
            <Reveal key={book.title} delay={index * 70}>
              <article className="library__book">
                <div
                  className="library__cover"
                  style={{ background: `linear-gradient(160deg, ${book.colors[0]}, ${book.colors[1]})` }}
                >
                  <span className="library__world">{book.world}</span>
                  <BookOpen size={34} />
                  <strong>{book.title}</strong>
                </div>
                <div className="library__meta">
                  <span>{book.author}</span>
                  <small>{book.age}</small>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
