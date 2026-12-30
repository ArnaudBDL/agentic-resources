import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
  {
    path: 'catalogue',
    loadChildren: () =>
      import('./features/catalogue/catalogue.routes').then((m) => m.CATALOGUE_ROUTES),
  },
  { path: '**', redirectTo: '' },
];
