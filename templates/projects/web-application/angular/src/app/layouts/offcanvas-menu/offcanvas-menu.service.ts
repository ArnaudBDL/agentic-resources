import { Injectable, signal } from '@angular/core';

// État partagé du menu mobile offcanvas : le bouton du header,
// l'entrée « Menu » de la barre basse et le panneau lisent et
// écrivent le même état, sans coupler les composants entre eux.
// Syntaxe signaux : adapter à la version choisie à
// l'initialisation si besoin, sans changer le contrat.
@Injectable({ providedIn: 'root' })
export class OffcanvasMenuService {
  readonly isOpen = signal(false);

  open(): void {
    this.isOpen.set(true);
  }

  close(): void {
    this.isOpen.set(false);
  }
}
