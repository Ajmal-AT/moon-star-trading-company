import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home/home').then(m => m.Home) },
    { path: 'auto-spare-parts', loadComponent: () => import('./pages/auto-spare-parts/auto-spare-parts').then(m => m.AutoSpareParts) },
    { path: 'vehicle-makes', loadComponent: () => import('./pages/vehicle-makes/vehicle-makes').then(m => m.VehicleMakes) },
    { path: 'safety-items', loadComponent: () => import('./pages/safety-items/safety-items').then(m => m.SafetyItems) },
    { path: 'branches', loadComponent: () => import('./pages/branches/branches').then(m => m.Branches) },
    { path: 'contact', loadComponent: () => import('./pages/contact/contact').then(m => m.Contact) },
    { path: 'not-found', loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound) },
    { path: '**', redirectTo: '' },
];
