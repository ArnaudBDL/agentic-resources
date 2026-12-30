import {
  Component,
  ElementRef,
  HostListener,
  effect,
  inject,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { OffcanvasMenuService } from './offcanvas-menu.service';

// Layout autonome : menu mobile en offcanvas (défaut mobile).
// Tiroir latéral, fermeture Échap / clic extérieur / navigation,
// focus piégé dans le panneau puis rendu au bouton d'ouverture,
// défilement du fond bloqué. Visible seulement sous le
// breakpoint mobile (voir le SCSS) ; la navigation desktop du
// header reste inchangée. Destinations : mêmes entrées que la
// navigation desktop, déclarées une fois dans le projet.
@Component({
  selector: 'app-offcanvas-menu',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './offcanvas-menu.component.html',
  styleUrl: './offcanvas-menu.component.scss',
})
export class OffcanvasMenuComponent {
  protected readonly menu = inject(OffcanvasMenuService);
  private readonly host = inject(ElementRef<HTMLElement>);
  private previouslyFocused: HTMLElement | null = null;

  constructor() {
    effect(() => {
      if (this.menu.isOpen()) {
        this.previouslyFocused =
          document.activeElement as HTMLElement | null;
        document.body.classList.add('offcanvas-open');
        // Laisser le panneau se rendre avant de déplacer le focus.
        queueMicrotask(() => this.focusFirst());
      } else {
        document.body.classList.remove('offcanvas-open');
        this.previouslyFocused?.focus();
        this.previouslyFocused = null;
      }
    });
  }

  protected open(): void {
    this.menu.open();
  }

  protected close(): void {
    this.menu.close();
  }

  // Clavier : Échap ferme, Tab boucle dans le panneau ouvert.
  @HostListener('document:keydown', ['$event'])
  protected onKeydown(event: KeyboardEvent): void {
    if (!this.menu.isOpen()) return;
    if (event.key === 'Escape') {
      this.close();
    } else if (event.key === 'Tab') {
      this.trapTab(event);
    }
  }

  // Retour au breakpoint desktop : refermer proprement.
  // Breakpoint aligné sur le jeton SCSS du composant.
  @HostListener('window:resize')
  protected onResize(): void {
    if (window.matchMedia('(min-width: 48.01rem)').matches) {
      this.close();
    }
  }

  private focusableElements(): HTMLElement[] {
    const panel = this.host.nativeElement.querySelector(
      '.layout-offcanvas__panel',
    );
    if (!panel) return [];
    return Array.from(
      panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), ' +
          '[tabindex]:not([tabindex="-1"])',
      ),
    );
  }

  private focusFirst(): void {
    this.focusableElements()[0]?.focus();
  }

  private trapTab(event: KeyboardEvent): void {
    const items = this.focusableElements();
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}
