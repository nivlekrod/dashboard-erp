import { Employee } from '../employee.model';
import { Sale } from '../sales.models';


export interface EmployeeStatusMetrics {
  total_employees: number;
  active_employees: number;
  inactive_employees: number;
}

export interface GenderDistribution {
  male_count: number;
  female_count: number;
}

export interface DepartmentDistribution {
  department_name: string;
  employee_count: number;
}

export interface EmployeePerformance {
  employee: Employee;
  total_sales_value: number;
  total_sales_count: number;
  recent_sales: Sale[];
}
