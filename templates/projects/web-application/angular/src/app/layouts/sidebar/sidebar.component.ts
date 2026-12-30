import { Component } from '@angular/core';

// Layout autonome : une responsabilité, template et styles propres.
@Component({
  selector: 'app-sidebar',
  standalone: true,
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {}
