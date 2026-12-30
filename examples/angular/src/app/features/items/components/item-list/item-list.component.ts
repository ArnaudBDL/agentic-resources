import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';

import { Item, ITEM_STATUS_LABELS } from '../../models/item.model';
import { ItemService } from '../../services/item.service';

/** Liste des items : un seul rôle, afficher et naviguer. */
@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './item-list.component.html',
  styleUrl: './item-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemListComponent implements OnInit {
  private readonly itemService = inject(ItemService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly items = signal<readonly Item[]>([]);
  protected readonly total = signal(0);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly statusLabels = ITEM_STATUS_LABELS;

  ngOnInit(): void {
    this.itemService
      .list()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (result) => {
          this.items.set(result.data);
          this.total.set(result.total);
          this.loading.set(false);
        },
        error: (error: Error) => {
          this.error.set(error.message);
          this.loading.set(false);
        },
      });
  }
}
