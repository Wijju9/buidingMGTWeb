import { Routes } from '@angular/router';

export const appRoutes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', loadComponent: () => import('../features/login.page') },
  { path: 'dashboard', loadComponent: () => import('../features/dashboard.page') },
  { path: 'complaints', loadComponent: () => import('../features/complaints.page') },
  { path: 'billing', loadComponent: () => import('../features/billing.page') },
  { path: 'visitors', loadComponent: () => import('../features/visitors.page') },
  { path: 'vehicles', loadComponent: () => import('../features/vehicles.page') },
  { path: 'family-members', loadComponent: () => import('../features/family-members.page') },
  { path: 'staff', loadComponent: () => import('../features/staff.page') },
  { path: 'security', loadComponent: () => import('../features/security.page') },
  { path: 'parking', loadComponent: () => import('../features/parking.page') },
  { path: 'amenities', loadComponent: () => import('../features/amenities.page') },
  { path: 'reports', loadComponent: () => import('../features/reports.page') },
  { path: 'settings', loadComponent: () => import('../features/settings.page') },
  { path: '**', redirectTo: 'dashboard' }
];
