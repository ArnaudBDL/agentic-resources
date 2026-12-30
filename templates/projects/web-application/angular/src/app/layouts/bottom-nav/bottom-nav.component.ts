import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { OffcanvasMenuService } from '../offcanvas-menu/offcanvas-menu.service';

// Layout autonome : barre de navigation basse mobile, selon
// l'application (actions principales au pouce, 3 à 5 entrées).
// Coexiste avec l'offcanvas : barre = principal, offcanvas =
// reste (entrée « Menu » ci-dessous). Retirer ce composant si
// le choix d'initialisation est offcanvas seul.
@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './bottom-nav.component.html',
  styleUrl: './bottom-nav.component.scss',
})
export class BottomNavComponent {
  protected readonly menu = inject(OffcanvasMenuService);

  protected openMenu(): void {
    this.menu.open();
  }
}
