import { Component, Input } from '@angular/core';

// Page d'erreur generique (401/403/404/405/500, + CSRF si cookie) :
// message public neutre, detail journalise cote serveur seulement,
// jamais de stack trace. Textes externalises : translations/errors.*.yml
@Component({
  selector: 'app-error-page',
  standalone: true,
  template: '<main><h1>{{ code }}</h1><p>Une erreur est survenue.</p></main>',
})
export class ErrorPage {
  @Input() code = 404;
}
