import { Routes } from '@angular/router';

// Feature autonome, chargée en lazy loading depuis app.routes.ts.
export const CATALOGUE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./catalogue-list.component').then((m) => m.CatalogueListComponent),
  },
];
