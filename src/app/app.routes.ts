import { Routes } from '@angular/router';

export const routes: Routes = [
  {path: 'home', loadChildren: () => import('./home-page/home.routes').then(m => m.routes)},
  {path: 'auth', loadChildren: () => import('./modules/auth/auth.routes').then(m => m.routes)},
  {path: '**', redirectTo: 'auth'},
];
