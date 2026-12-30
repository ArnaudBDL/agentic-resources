import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layouts/header/header.component';
import { TopBarComponent } from './layouts/top-bar/top-bar.component';
import { SidebarComponent } from './layouts/sidebar/sidebar.component';
import { FooterComponent } from './layouts/footer/footer.component';
import { ToastComponent } from './shared/components/toast/toast.component';

// Shell racine : compose les layouts autonomes, ne contient aucune logique métier.
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, TopBarComponent, SidebarComponent, FooterComponent, ToastComponent],
  template: `
    <app-top-bar />
    <app-header />
    <div class="shell">
      <app-sidebar />
      <main><router-outlet /></main>
    </div>
    <app-footer />
    <app-toast />
  `,
  styles: [`.shell { display: flex; gap: 1rem; } main { flex: 1; min-width: 0; }`],
})
export class AppComponent {}
