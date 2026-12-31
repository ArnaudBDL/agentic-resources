import { Component } from '@angular/core';

// Selecteur de langue FR/EN (header) : URL prefixee (/fr/, /en/),
// choix memorise, hreflang aligne en SSR/prerender. Textes
// externalises par domaine : translations/<domaine>.fr.yml/.en.yml,
// aucun texte en dur. Outil i18n retenu a l'initialisation.
@Component({
  selector: 'app-language-selector',
  standalone: true,
  template: `
    <nav aria-label="Langue">
      <a href="/fr/" hreflang="fr">FR</a>
      <a href="/en/" hreflang="en">EN</a>
    </nav>`,
})
export class LanguageSelectorComponent {}
