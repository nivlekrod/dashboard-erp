import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import {
  EmployeeStatusMetrics,
  GenderDistribution,
} from '../../models/dashboard/employee-dashboard.models';
import { Employee } from '../../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeDashboardService {
  private readonly http = inject(HttpClient);

  private readonly employeeApiUrl = 'http://localhost:8000/api/employees/';

  getOverviewMetrics(): Observable<EmployeeStatusMetrics> {
    return this.http.get<Employee[]>(this.employeeApiUrl).pipe(
      map((employees: Employee[]) => {
        const total = employees.length;
        const active = employees.filter((emp) => emp.is_active).length;

        return {
          total_employees: total,
          active_employees: active,
          inactive_employees: total - active,
        };
      }),
    );
  }

  getGenderDistribution(): Observable<GenderDistribution> {
    return this.http.get<Employee[]>(this.employeeApiUrl).pipe(
      map((employees: Employee[]) => {
        return {
          male_count: employees.filter((emp) => emp.gender === 'M').length,
          female_count: employees.filter((emp) => emp.gender === 'F').length,
        };
      }),
    );
  }
}
