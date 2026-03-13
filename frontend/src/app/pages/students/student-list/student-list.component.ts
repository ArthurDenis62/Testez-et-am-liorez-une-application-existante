import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Student } from '../../../core/models/Student';
import { StudentService } from '../../../core/service/student.service';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './student-list.component.html'
})
export class StudentListComponent implements OnInit {
  private studentService = inject(StudentService);

  students: Student[] = [];
  errorMessage = '';

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAll().subscribe({
      next: (students) => {
        this.students = students;
      },
      error: (error) => {
        this.errorMessage = error?.error?.message || 'Erreur lors du chargement des étudiants';
      }
    });
  }

  deleteStudent(id?: number): void {
    if (!id) {
      return;
    }

    this.studentService.delete(id).subscribe({
      next: () => {
        this.loadStudents();
      },
      error: (error) => {
        this.errorMessage = error?.error?.message || 'Erreur lors de la suppression de l\'étudiant';
      }
    });
  }
}
