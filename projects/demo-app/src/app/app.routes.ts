import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/filter-demo', pathMatch: 'full' },
  {
    path: 'filter-demo',
    loadComponent: () => import('./demo-filter.component').then(m => m.DemoFilterComponent)
  }
];
