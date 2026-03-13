import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { StudentListComponent } from './student-list.component';
import { StudentService } from '../../../core/service/student.service';

class StudentServiceMock {
  getAll = jest.fn();
  delete = jest.fn();
}

describe('StudentListComponent', () => {
  let component: StudentListComponent;
  let fixture: ComponentFixture<StudentListComponent>;
  let studentServiceMock: StudentServiceMock;

  beforeEach(async () => {
    studentServiceMock = new StudentServiceMock();

    await TestBed.configureTestingModule({
      imports: [StudentListComponent],
      providers: [
        provideRouter([]),
        { provide: StudentService, useValue: studentServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentListComponent);
    component = fixture.componentInstance;
  });

  it('should load students on init', () => {
    studentServiceMock.getAll.mockReturnValue(of([
      { id: 1, firstName: 'Alice', lastName: 'Martin', email: 'alice@mail.com' }
    ]));

    fixture.detectChanges();

    expect(studentServiceMock.getAll).toHaveBeenCalled();
    expect(component.students).toHaveLength(1);
    expect(component.errorMessage).toBe('');
  });

  it('should set error message when loading students fails', () => {
    studentServiceMock.getAll.mockReturnValue(throwError(() => ({ error: { message: 'Load failed' } })));

    fixture.detectChanges();

    expect(component.errorMessage).toBe('Load failed');
  });

  it('should delete student and reload list', () => {
    studentServiceMock.getAll.mockReturnValue(of([]));
    studentServiceMock.delete.mockReturnValue(of(undefined));

    component.deleteStudent(1);

    expect(studentServiceMock.delete).toHaveBeenCalledWith(1);
    expect(studentServiceMock.getAll).toHaveBeenCalled();
  });

  it('should not call delete when id is missing', () => {
    component.deleteStudent(undefined);

    expect(studentServiceMock.delete).not.toHaveBeenCalled();
  });
});
