import { Component, inject, OnInit, signal } from '@angular/core';
import { EmployeeDashboardService } from '../../services/dashboard/employee-dashboard-service';
import {
  EmployeeStatusMetrics,
  GenderDistribution,
} from '../../models/dashboard/employee-dashboard.models';
import { Employee } from '../../models/employee.model';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-employee-dashboard',
  imports: [MatCardModule, MatTableModule, MatChipsModule, MatProgressSpinnerModule, MatIconModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.css',
})
export class EmployeeDashboardComponent implements OnInit {
  private readonly dashboardService = inject(EmployeeDashboardService);

  // Define the columns for the Material Table
  displayedColumns: string[] = ['name', 'admission', 'status'];

  // UI State Signals
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Data Signals - As listas e objetos devem iniciar vazios/nulos
  metrics = signal<EmployeeStatusMetrics | null>(null);
  genderDistribution = signal<GenderDistribution | null>(null);
  recentHires = signal<Employee[]>([]);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  /**
   * Orchestrates the fetching of all dashboard data
   */
  loadDashboardData(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Call Overview Metrics
    this.dashboardService.getOverviewMetrics().subscribe({
      next: (data) => this.metrics.set(data),
      error: (err) => this.handleError(err),
    });

    // Call Gender Distribution
    this.dashboardService.getGenderDistribution().subscribe({
      next: (data) => this.genderDistribution.set(data),
      error: (err) => this.handleError(err),
    });
  }

  private handleError(error: any): void {
    console.error('Dashboard Error:', error);
    this.errorMessage.set('Failed to load some dashboard data. Please try again later.');
    this.isLoading.set(false);
  }
}
