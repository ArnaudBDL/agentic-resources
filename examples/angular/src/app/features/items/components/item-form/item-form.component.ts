import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import {
  ItemPayload,
  ItemStatus,
  ITEM_STATUS_LABELS,
} from '../../models/item.model';
import { ItemService } from '../../services/item.service';

/** Création (sans id) et édition (avec id) : même formulaire typé. */
@Component({
  selector: 'app-item-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './item-form.component.html',
  styleUrl: './item-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemFormComponent implements OnInit {
  readonly id = input<string | undefined>(undefined);

  private readonly itemService = inject(ItemService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly saving = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly statusOptions = Object.entries(ITEM_STATUS_LABELS) as [
    ItemStatus,
    string,
  ][];

  protected readonly form = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(120)],
    }),
    description: new FormControl<string | null>(null, {
      validators: [Validators.maxLength(2000)],
    }),
    status: new FormControl<ItemStatus>('draft', { nonNullable: true }),
  });

  ngOnInit(): void {
    const id = this.id();
    if (!id) {
      return;
    }
    this.itemService
      .getById(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (item) =>
          this.form.patchValue({
            name: item.name,
            description: item.description,
            status: item.status,
          }),
        error: (error: Error) => this.error.set(error.message),
      });
  }

  protected submit(): void {
    if (this.form.invalid || this.saving()) {
      this.form.markAllAsTouched();
      return;
    }
    const payload: ItemPayload = this.form.getRawValue();
    const id = this.id();
    const request = id
      ? this.itemService.update(id, payload)
      : this.itemService.create(payload);

    this.saving.set(true);
    this.error.set(null);
    request.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => void this.router.navigateByUrl('/items'),
      error: (error: Error) => {
        this.error.set(error.message);
        this.saving.set(false);
      },
    });
  }
}
