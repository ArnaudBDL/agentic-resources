import { Component } from '@angular/core';

// Consentement cookies par defaut : aucun pixel ni mesure avant
// accord, refus aussi simple qu'accepter et memorise, identifiants
// par l'environnement. Voir conventions/general/seo-geo.md.
@Component({
  selector: 'app-cookie-consent',
  standalone: true,
  template: `
    @if (!choice) {
      <section class="cookie-consent" aria-label="Consentement cookies">
        <p>Mesure d'audience et publicite seulement avec votre accord.</p>
        <button type="button" (click)="choose('refused')">Refuser</button>
        <button type="button" (click)="choose('accepted')">Accepter</button>
      </section>
    }`,
})
export class CookieConsentComponent {
  choice = localStorage.getItem('cookie-consent');
  choose(value: 'accepted' | 'refused'): void {
    this.choice = value;
    localStorage.setItem('cookie-consent', value);
    // TODO projet : ne charger mesure/publicite que si accepted.
  }
}
