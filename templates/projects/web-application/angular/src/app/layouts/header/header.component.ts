import { Component } from '@angular/core';

// Layout autonome : une responsabilité, template et styles propres.
@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {}
