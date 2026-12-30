import { Component } from '@angular/core';

// Layout autonome : une responsabilité, template et styles propres.
@Component({
  selector: 'app-top-bar',
  standalone: true,
  templateUrl: './top-bar.component.html',
  styleUrl: './top-bar.component.scss',
})
export class TopBarComponent {}
