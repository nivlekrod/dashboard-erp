import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee-service';
import { Gender } from '../../models/commons/gender.enum';
import { Employee } from '../../models/employee.model';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-employee-form',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    MatButtonModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './employee-form.component.html',
  styleUrl: './employee-form.component.css',
})
export class EmployeeFormComponent {
  private readonly fb = inject(FormBuilder);
  private readonly employeeService = inject(EmployeeService);

  public readonly genderEnum = Gender;

  isLoading = signal<boolean>(false);
  errorMessage = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  employeeForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    salary: ['', [Validators.required, Validators.min(0)]],
    admission: ['', Validators.required],
    birth: ['', Validators.required],
    gender: ['', Validators.required],
    is_active: [true],
    district: ['', Validators.required],
    department: ['', Validators.required],
    marital_status: ['', Validators.required],
  });

  onSubmit(): void {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set(null);
    this.successMessage.set(null);

    const newEmployee: Partial<Employee> = this.employeeForm.value;

    this.employeeService.createEmployee(newEmployee).subscribe({
      next: (createdEmployee: Employee) => {
        this.successMessage.set('Employee successfully created!');
        this.isLoading.set(false);

        this.employeeForm.reset({ is_active: true });
      },
      error: (error) => {
        console.error('Submission error:', error);
        this.errorMessage.set(
          'Failed to create employee. Please check the backend connection and data.',
        );
        this.isLoading.set(false);
      },
    });
  }
}
