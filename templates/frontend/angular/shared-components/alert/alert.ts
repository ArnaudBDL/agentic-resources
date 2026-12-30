import { Component, input, output } from '@angular/core';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

/**
 * Message persistant dans le flux de la page, générique.
 *
 * Contrairement au toast, l'alerte reste affichée jusqu'à ce que
 * l'appelant la retire (en réponse à `dismissed` si elle est
 * fermable). Contenu riche possible par projection.
 *
 * Syntaxe signaux (`input()`/`output()`) : à adapter à la version
 * choisie à l'interview d'initialisation si besoin.
 */
@Component({
  selector: 'app-alert',
  standalone: true,
  templateUrl: './alert.html',
  styleUrl: './alert.scss',
})
export class Alert {
  readonly title = input('');
  readonly message = input('');
  readonly variant = input<AlertVariant>('info');
  readonly dismissible = input(false);
  /** Libellé du bouton de fermeture (à brancher sur la langue du projet). */
  readonly closeLabel = input('Fermer');

  readonly dismissed = output<void>();

  /** Erreur/avertissement : annonce immédiate ; sinon, annonce polie. */
  protected get assertive(): boolean {
    return this.variant() === 'error' || this.variant() === 'warning';
  }
}
