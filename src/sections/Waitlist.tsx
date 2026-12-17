import { PartyPopper } from 'lucide-react';
import { useState, type FormEvent } from 'react';

import { joinWaitlist, WaitlistError } from '@/api/waitlist';
import { ageRanges, validateWaitlist, type WaitlistEntry, type WaitlistErrors } from '@/domain/waitlist';
import { Button } from '@/ui/Button';
import { Cloud, Sparkle } from '@/ui/Decor';
import { Tori } from '@/ui/Tori';

import './Waitlist.css';

const empty: WaitlistEntry = { name: '', email: '', ageRange: '', consent: false };

type Status = 'idle' | 'sending' | 'done' | 'error';

export function Waitlist() {
  const [entry, setEntry] = useState<WaitlistEntry>(empty);
  const [errors, setErrors] = useState<WaitlistErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const update = <K extends keyof WaitlistEntry>(key: K, value: WaitlistEntry[K]) => {
    setEntry((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateWaitlist(entry);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      await joinWaitlist(entry);
      setStatus('done');
    } catch (error) {
      setStatus('error');
      setMessage(error instanceof WaitlistError ? error.message : 'Algo salió mal. Inténtalo de nuevo.');
    }
  };

  return (
    <section id="lista-de-espera" className="section waitlist">
      <div className="container">
        <div className="waitlist__panel">
          <Cloud className="waitlist__cloud waitlist__cloud--1" />
          <Cloud className="waitlist__cloud waitlist__cloud--2" />
          <Sparkle className="waitlist__sparkle" />

          <div className="waitlist__copy">
            <Tori size={140} waving className="float" />
            <h2>Sé de las primeras familias en vivir la aventura</h2>
            <p>
              Únete a la lista de espera y te avisaremos apenas Lectoria esté lista, con un precio especial de lanzamiento.
            </p>
          </div>

          {status === 'done' ? (
            <div className="waitlist__success" role="status">
              <PartyPopper size={40} />
              <h3>¡Listo, {entry.name.trim().split(' ')[0]}!</h3>
              <p>Ya estás en la lista. Te escribiremos a {entry.email.trim()} cuando abramos.</p>
            </div>
          ) : (
            <form className="waitlist__form" onSubmit={onSubmit} noValidate>
              <label>
                <span>Tu nombre</span>
                <input
                  name="name"
                  autoComplete="name"
                  value={entry.name}
                  onChange={(event) => update('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && <small id="error-name">{errors.name}</small>}
              </label>
              <label>
                <span>Tu correo</span>
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={entry.email}
                  onChange={(event) => update('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && <small id="error-email">{errors.email}</small>}
              </label>
              <fieldset aria-describedby={errors.ageRange ? 'error-age' : undefined}>
                <legend>Edad de tu hijo</legend>
                <div className="waitlist__ages">
                  {ageRanges.map((range) => (
                    <label key={range} className={entry.ageRange === range ? 'is-selected' : ''}>
                      <input
                        type="radio"
                        name="ageRange"
                        value={range}
                        checked={entry.ageRange === range}
                        onChange={() => update('ageRange', range)}
                      />
                      {range}
                    </label>
                  ))}
                </div>
                {errors.ageRange && <small id="error-age">{errors.ageRange}</small>}
              </fieldset>
              <label className="waitlist__consent">
                <input
                  type="checkbox"
                  checked={entry.consent}
                  onChange={(event) => update('consent', event.target.checked)}
                  aria-describedby={errors.consent ? 'error-consent' : undefined}
                />
                <span>Acepto que Lectoria me escriba sobre el lanzamiento.</span>
              </label>
              {errors.consent && (
                <small id="error-consent" className="waitlist__error">
                  {errors.consent}
                </small>
              )}
              {status === 'error' && (
                <p className="waitlist__error" role="alert">
                  {message}
                </p>
              )}
              <Button type="submit" variant="sun" size="lg" disabled={status === 'sending'}>
                {status === 'sending' ? 'Enviando…' : 'Unirme a la lista de espera'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
