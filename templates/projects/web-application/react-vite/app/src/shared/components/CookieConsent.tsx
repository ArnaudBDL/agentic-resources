import { useState } from 'react';
// Aucun pixel/mesure avant accord, refus aussi simple, memorise.
export function CookieConsent() {
  const [choice, setChoice] = useState(localStorage.getItem('cookie-consent'));
  if (choice) return null;
  const choose = (v: string) => { localStorage.setItem('cookie-consent', v); setChoice(v); };
  return (<section className="cookie-consent" aria-label="Consentement cookies">
    <p>Mesure et publicite seulement avec votre accord.</p>
    <button type="button" onClick={() => choose('refused')}>Refuser</button>
    <button type="button" onClick={() => choose('accepted')}>Accepter</button>
  </section>);
}
