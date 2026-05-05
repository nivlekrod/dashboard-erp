import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8000/api/employees/';


  createEmployee(employeeData: Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.apiUrl, employeeData);
  }
}
