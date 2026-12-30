import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  template: `
    <div class="toasts" aria-live="polite">
      @for (toast of service.toasts(); track toast.id) {
        <p [class]="'toast toast--' + toast.type">
          {{ toast.message }}
          <button type="button" (click)="service.dismiss(toast.id)" aria-label="Fermer">×</button>
        </p>
      }
    </div>
  `,
  styles: [`.toasts { position: fixed; right: 1rem; bottom: 1rem; display: grid; gap: .5rem; }`],
})
export class ToastComponent {
  readonly service = inject(ToastService);
}
