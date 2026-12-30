import {
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
} from '@angular/core';

/**
 * Fenêtre modale générique, posée par-dessus le layout.
 *
 * L'état ouvert appartient à l'appelant : le composant émet
 * `closed` (bouton, Échap ou clic sur le fond), l'appelant
 * repasse `open` à `false`.
 *
 * Syntaxe signaux (`input()`/`output()`, `@if`) : à adapter à la
 * version choisie à l'interview d'initialisation si besoin,
 * sans changer le contrat.
 */
@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.html',
  styleUrl: './modal.scss',
})
export class Modal {
  readonly open = input(false);
  readonly title = input('');
  readonly closeOnBackdrop = input(true);
  /** Libellé du bouton de fermeture (à brancher sur la langue du projet). */
  readonly closeLabel = input('Fermer');

  readonly closed = output<void>();

  private readonly host = inject(ElementRef<HTMLElement>);
  private previouslyFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      if (this.open()) {
        this.previouslyFocused =
          document.activeElement as HTMLElement | null;
        // Laisser le panneau se rendre avant de déplacer le focus.
        queueMicrotask(() => this.focusFirst());
      } else {
        this.previouslyFocused?.focus();
        this.previouslyFocused = null;
      }
    });
  }

  protected onBackdropClick(): void {
    if (this.closeOnBackdrop()) {
      this.closed.emit();
    }
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.stopPropagation();
      this.closed.emit();
    } else if (event.key === 'Tab') {
      this.trapTab(event);
    }
  }

  private focusableElements(): HTMLElement[] {
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), ' +
      'select:not([disabled]), textarea:not([disabled]), ' +
      '[tabindex]:not([tabindex="-1"])';
    return Array.from(
      this.host.nativeElement.querySelectorAll<HTMLElement>(selector),
    );
  }

  private focusFirst(): void {
    const [first] = this.focusableElements();
    (first ?? this.panel()).focus();
  }

  private panel(): HTMLElement | null {
    return this.host.nativeElement.querySelector('.modal__panel');
  }

  /** Focus trap : Tab / Shift+Tab bouclent à l'intérieur du modal. */
  private trapTab(event: KeyboardEvent): void {
    const focusable = this.focusableElements();
    if (focusable.length === 0) {
      event.preventDefault();
      this.panel()?.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === this.panel())) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
