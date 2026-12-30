import { Component } from '@angular/core';

// Layout autonome : une responsabilité, template et styles propres.
@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {}
