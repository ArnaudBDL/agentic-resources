import { DatePipe } from '@angular/common';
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
import { RouterLink } from '@angular/router';

import { Item, ITEM_STATUS_LABELS } from '../../models/item.model';
import { ItemService } from '../../services/item.service';

/** Lecture d'un item. L'id vient du paramètre de route (input binding). */
@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './item-detail.component.html',
  styleUrl: './item-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemDetailComponent implements OnInit {
  readonly id = input.required<string>();

  private readonly itemService = inject(ItemService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly item = signal<Item | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly statusLabels = ITEM_STATUS_LABELS;

  ngOnInit(): void {
    this.itemService
      .getById(this.id())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (item) => this.item.set(item),
        error: (error: Error) => this.error.set(error.message),
      });
  }
}
