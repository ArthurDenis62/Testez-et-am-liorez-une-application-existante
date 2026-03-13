import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentService } from '../../../core/service/student.service';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './student-form.component.html'
})
export class StudentFormComponent implements OnInit {
  private formBuilder = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private studentService = inject(StudentService);

  form: FormGroup = new FormGroup({});
  submitted = false;
  isEdit = false;
  studentId?: number;
  errorMessage = '';

  ngOnInit(): void {
    this.form = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]]
    });

    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEdit = true;
      this.studentId = Number(idParam);
      this.studentService.getById(this.studentId).subscribe({
        next: (student) => {
          this.form.patchValue({
            firstName: student.firstName,
            lastName: student.lastName,
            email: student.email
          });
        },
        error: (error) => {
          this.errorMessage = error?.error?.message || 'Erreur lors du chargement de l\'étudiant';
        }
      });
    }
  }

  get controls() {
    return this.form.controls;
  }

  onSubmit(): void {
    this.submitted = true;
    this.errorMessage = '';

    if (this.form.invalid) {
      return;
    }

    const payload = {
      firstName: this.form.get('firstName')?.value,
      lastName: this.form.get('lastName')?.value,
      email: this.form.get('email')?.value
    };

    if (this.isEdit && this.studentId) {
      this.studentService.update(this.studentId, payload).subscribe({
        next: () => this.router.navigate(['/students']),
        error: (error) => {
          this.errorMessage = error?.error?.message || 'Erreur lors de la mise à jour';
        }
      });
      return;
    }

    this.studentService.create(payload).subscribe({
      next: () => this.router.navigate(['/students']),
      error: (error) => {
        this.errorMessage = error?.error?.message || 'Erreur lors de la création';
      }
    });
  }
}
