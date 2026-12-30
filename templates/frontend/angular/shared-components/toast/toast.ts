import { Component, effect, input, output } from '@angular/core';

export type ToastVariant = 'info' | 'success' | 'warning' | 'error';

/**
 * Notification éphémère générique.
 *
 * Émet `dismissed` (bouton de fermeture ou fin de `durationMs`) ;
 * l'appelant retire le toast. Une information indispensable ne
 * va pas dans un toast : utiliser `app-alert`.
 *
 * Syntaxe signaux (`input()`/`output()`) : à adapter à la version
 * choisie à l'interview d'initialisation si besoin.
 */
@Component({
  selector: 'app-toast',
  standalone: true,
  templateUrl: './toast.html',
  styleUrl: './toast.scss',
})
export class Toast {
  readonly message = input('');
  readonly variant = input<ToastVariant>('info');
  readonly dismissible = input(true);
  /** Fermeture automatique après ce délai ; 0 = jamais. */
  readonly durationMs = input(0);
  /** Libellé du bouton de fermeture (à brancher sur la langue du projet). */
  readonly closeLabel = input('Fermer');

  readonly dismissed = output<void>();

  constructor() {
    effect((onCleanup) => {
      const duration = this.durationMs();
      if (duration <= 0) {
        return;
      }
      const timer = setTimeout(() => this.dismissed.emit(), duration);
      onCleanup(() => clearTimeout(timer));
    });
  }

  /** Erreur/avertissement : annonce immédiate ; sinon, annonce polie. */
  protected get assertive(): boolean {
    return this.variant() === 'error' || this.variant() === 'warning';
  }
}
