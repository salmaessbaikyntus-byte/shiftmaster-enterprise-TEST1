import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'analytics', pathMatch: 'full' },
  { path: 'analytics', loadComponent: () => import('./components/analytics-view/analytics-view.component').then(m => m.AnalyticsViewComponent) },
  { path: 'reporting', loadComponent: () => import('./components/reporting-view/reporting-view.component').then(m => m.ReportingViewComponent) },
  { path: 'dossier/:employeeId', loadComponent: () => import('./components/dossier-salarie/dossier-salarie.component').then(m => m.DossierSalarieComponent) },
  { path: '**', redirectTo: 'analytics' },
];
