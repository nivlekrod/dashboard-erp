import { Routes } from '@angular/router';
import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard.component';
import { EmployeeFormComponent } from './components/employee-form/employee-form.component';

export const routes: Routes = [
  { path: 'dashboard', component: EmployeeDashboardComponent },
  { path: 'employee/new', component: EmployeeFormComponent },

  // Default route: redireciona para o dashboard ao abrir o app
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  // Wildcard route: redireciona para o dashboard se a URL não for encontrada
  { path: '**', redirectTo: '/dashboard' },
];
