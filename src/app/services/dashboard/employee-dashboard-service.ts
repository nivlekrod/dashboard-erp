import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  EmployeeStatusMetrics,
  GenderDistribution,
} from '../../models/dashboard/employee-dashboard.models';
import { Employee } from '../../models/employee.model';

export interface DashboardPayload {
  metrics: EmployeeStatusMetrics;
  gender: GenderDistribution;
  recent: Employee[];
}

@Injectable({
  providedIn: 'root',
})
export class EmployeeDashboardService {
  private readonly http = inject(HttpClient);

  // Limite alto para garantir que todos os dados venham
  private readonly employeeApiUrl = 'http://localhost:8000/api/employees/?limit=1000';

  private extractData(response: any): any[] {
    return response.results ? response.results : response;
  }

  /**
   * Faz apenas UMA requisição e distribui os dados para os três cards do Dashboard.
   */
  getDashboardData(): Observable<DashboardPayload> {
    return this.http.get<any>(this.employeeApiUrl).pipe(
      map((response) => {
        const employees = this.extractData(response);

        // 1. Calcula as Métricas
        const total = employees.length;
        const active = employees.filter(
          (emp: any) => emp.is_active === true || emp.active === true,
        ).length;

        const metrics: EmployeeStatusMetrics = {
          total_employees: total,
          active_employees: active,
          inactive_employees: total - active,
        };

        // 2. Calcula Distribuição de Gênero
        const gender: GenderDistribution = {
          male_count: employees.filter((emp: any) => emp.gender === 'M').length,
          female_count: employees.filter((emp: any) => emp.gender === 'F').length,
        };

        // 3. Calcula Contratações Recentes (Pega os 5 mais novos)
        const recent: Employee[] = [...employees]
          .sort((a: any, b: any) => {
            const dateA = new Date(a.admission || a.admission_date || 0).getTime();
            const dateB = new Date(b.admission || b.admission_date || 0).getTime();
            return dateB - dateA;
          })
          .slice(0, 5);

        // Devolve o pacote completo de uma vez só!
        return { metrics, gender, recent };
      }),
    );
  }
}
