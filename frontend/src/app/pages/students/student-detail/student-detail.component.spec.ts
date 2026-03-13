import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { StudentDetailComponent } from './student-detail.component';
import { StudentService } from '../../../core/service/student.service';

class StudentServiceMock {
  getById = jest.fn();
}

describe('StudentDetailComponent', () => {
  let component: StudentDetailComponent;
  let fixture: ComponentFixture<StudentDetailComponent>;
  let studentServiceMock: StudentServiceMock;

  beforeEach(async () => {
    studentServiceMock = new StudentServiceMock();

    await TestBed.configureTestingModule({
      imports: [StudentDetailComponent],
      providers: [
        provideRouter([]),
        { provide: StudentService, useValue: studentServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '1' })
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentDetailComponent);
    component = fixture.componentInstance;
  });

  it('should load student on init', () => {
    studentServiceMock.getById.mockReturnValue(of({
      id: 1,
      firstName: 'Alice',
      lastName: 'Martin',
      email: 'alice@mail.com'
    }));

    fixture.detectChanges();

    expect(studentServiceMock.getById).toHaveBeenCalledWith(1);
    expect(component.student?.id).toBe(1);
  });

  it('should set error message when load fails', () => {
    studentServiceMock.getById.mockReturnValue(throwError(() => ({ error: { message: 'Detail failed' } })));

    fixture.detectChanges();

    expect(component.errorMessage).toBe('Detail failed');
  });
});
