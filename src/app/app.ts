import { Component, computed, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('dashboard-funcionarios');

  // // Estado da Lista
  // employeeList = signal<Employee[]>([]);
  //
  // // Estado do Formulário
  // newName = signal('');
  // newSalary = signal<number | null>(null);
  // newSex = signal<'Male' | 'Female'>('Male');
  //
  // // Cálculos Automáticos (Computed Signals)
  // totalMenSalary = computed(() =>
  //   this.employeeList()
  //     .filter((e) => e.sex === 'Male')
  //     .reduce((acc, curr) => acc + (curr.salary || 0), 0),
  // );
  //
  // totalWomenSalary = computed(() =>
  //   this.employeeList()
  //     .filter((e) => e.sex === 'Female')
  //     .reduce((acc, curr) => acc + (curr.salary || 0), 0),
  // );
  //
  // addEmployee(): void {
  //   const name = this.newName().trim();
  //   const salary = this.newSalary();
  //   const sex = this.newSex();
  //
  //   if (name && salary !== null && salary > 0) {
  //     const newEmployee: Employee = { name, salary, sex };
  //
  //     this.employeeList.update((list) => [...list, newEmployee]);
  //
  //     // Reset Form
  //     this.newName.set('');
  //     this.newSalary.set(null);
  //   }
  // }
}

// export interface Employee {
//   name: string;
//   salary: number;
//   sex: 'Male' | 'Female';
// }
