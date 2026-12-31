import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage) },
  {
    path: 'catalogue',
    loadChildren: () =>
      import('./features/catalogue/catalogue.routes').then((m) => m.CATALOGUE_ROUTES),
  },
  // Pages d'erreur : 401/403/405/500 via la garde/intercepteur ou
  // la route dediee du projet ; 404 = route inconnue (jamais de
  // redirection silencieuse vers l'accueil).
  { path: 'erreur/:code', loadComponent: () => import('./pages/errors/error.page').then((m) => m.ErrorPage) },
  { path: '**', loadComponent: () => import('./pages/errors/error.page').then((m) => m.ErrorPage), data: { code: 404 } },
];
