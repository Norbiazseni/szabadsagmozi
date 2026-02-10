import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then(m => m.Home)
  },
  {
    path: 'film/:id',
    loadComponent: () => import('./features/movie-details/movie-details').then(m => m.MovieDetails)
  },
  {
    path: 'musor',
    loadComponent: () => import('./features/schedule/schedule').then(m => m.Schedule)
  },
  {
    path: 'jegyarak',
    loadComponent: () => import('./features/jegyarak/jegyarak').then(m => m.Jegyarak)
  },
  {
    path: 'teremberles',
    loadComponent: () => import('./features/teremberles/teremberles').then(m => m.Teremberles)
  },
  {
    path: 'mediaajanlat',
    loadComponent: () => import('./features/mediaajanlat/mediaajanlat').then(m => m.Mediaajanlat)
  },
  {
    path: 'jegyrendeles/:screeningId',
    loadComponent: () => import('./features/ticket-purchase/ticket-purchase').then(m => m.TicketPurchase)
  },
  {
    path: 'admin/login',
    loadComponent: () => import('./features/admin-login/admin-login').then(m => m.AdminLoginComponent)
  },
  {
    path: 'admin/dashboard',
    loadComponent: () => import('./features/admin-dashboard/admin-dashboard').then(m => m.AdminDashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];