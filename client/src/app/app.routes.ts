import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./dashboard/dashboard-page.component'),
  },
  {
    path: 'tasks',
    loadComponent: () => import('./tasks/page/task-list-page.component'),
  },
];
