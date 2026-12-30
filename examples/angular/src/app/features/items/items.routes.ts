import { Routes } from '@angular/router';

/** Routes de la feature, chargées en lazy loading depuis l'app. */
export const ITEMS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./components/item-list/item-list.component').then(
        (m) => m.ItemListComponent,
      ),
    title: 'Items',
  },
  {
    path: 'new',
    loadComponent: () =>
      import('./components/item-form/item-form.component').then(
        (m) => m.ItemFormComponent,
      ),
    title: 'Nouvel item',
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./components/item-detail/item-detail.component').then(
        (m) => m.ItemDetailComponent,
      ),
    title: 'Détail de l’item',
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('./components/item-form/item-form.component').then(
        (m) => m.ItemFormComponent,
      ),
    title: 'Modifier l’item',
  },
];
