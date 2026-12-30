import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layouts/header/header.component';
import { TopBarComponent } from './layouts/top-bar/top-bar.component';
import { SidebarComponent } from './layouts/sidebar/sidebar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { OffcanvasMenuComponent } from './layouts/offcanvas-menu/offcanvas-menu.component';
import { BottomNavComponent } from './layouts/bottom-nav/bottom-nav.component';
import { ToastComponent } from './shared/components/toast/toast.component';

// Shell racine : compose les layouts autonomes, ne contient aucune logique métier.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, HeaderComponent, TopBarComponent, SidebarComponent,
    FooterComponent, OffcanvasMenuComponent, BottomNavComponent,
    ToastComponent,
  ],
  template: `
    <app-top-bar />
    <app-header />
    <!-- Navigation mobile : offcanvas par défaut, barre basse
         selon l'application (choix à l'initialisation). -->
    <app-offcanvas-menu />
    <div class="shell">
      <app-sidebar />
      <main><router-outlet /></main>
    </div>
    <app-footer />
    <app-bottom-nav />
    <app-toast />
  `,
  styles: [`
    .shell { display: flex; gap: 1rem; }
    main { flex: 1; min-width: 0; }
    /* Réserve la hauteur de la barre basse mobile */
    @media (max-width: 48rem) {
      .shell { padding-bottom: calc(3.5rem + env(safe-area-inset-bottom)); }
    }
  `],
})
export class AppComponent {}
