import { Component, OnInit, inject, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { EmployeeDashboardService } from '../../services/dashboard/employee-dashboard-service';
import {
  EmployeeStatusMetrics,
  GenderDistribution,
} from '../../models/dashboard/employee-dashboard.models';
import { Employee } from '../../models/employee.model';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [
    MatCardModule,
    MatTableModule,
    MatChipsModule,
    MatProgressSpinnerModule,
    MatIconModule,
    DatePipe,
  ],
  templateUrl: './employee-dashboard.component.html',
  styleUrl: './employee-dashboard.component.css',
})
export class EmployeeDashboardComponent implements OnInit {
  private readonly dashboardService = inject(EmployeeDashboardService);

  displayedColumns: string[] = ['name', 'admission', 'status'];

  // Controle de estado da UI
  isLoading = signal<boolean>(true);
  errorMessage = signal<string | null>(null);

  // Sinais de dados
  metrics = signal<EmployeeStatusMetrics | null>(null);
  genderDistribution = signal<GenderDistribution | null>(null);
  recentHires = signal<Employee[]>([]);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    // Agora fazemos uma única requisição veloz
    this.dashboardService.getDashboardData().subscribe({
      next: (data) => {
        // Preenche os cards
        this.metrics.set(data.metrics);
        this.genderDistribution.set(data.gender);
        this.recentHires.set(data.recent);

        // Remove a tela de carregamento (O segredo do sucesso!)
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Falha ao carregar dashboard:', err);
        this.errorMessage.set('Falha ao processar os dados recebidos.');
        this.isLoading.set(false);
      },
    });
  }
}
