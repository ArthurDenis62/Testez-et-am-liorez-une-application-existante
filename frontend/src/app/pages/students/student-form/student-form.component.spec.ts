import { ComponentFixture, TestBed } from '@angular/core/testing';
import { convertToParamMap, provideRouter, ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { StudentFormComponent } from './student-form.component';
import { StudentService } from '../../../core/service/student.service';

class StudentServiceMock {
  getById = jest.fn();
  create = jest.fn();
  update = jest.fn();
}

describe('StudentFormComponent', () => {
  let component: StudentFormComponent;
  let fixture: ComponentFixture<StudentFormComponent>;
  let studentServiceMock: StudentServiceMock;
  let router: Router;

  const createComponent = async (id: string | null) => {
    studentServiceMock = new StudentServiceMock();

    await TestBed.configureTestingModule({
      imports: [StudentFormComponent],
      providers: [
        provideRouter([]),
        { provide: StudentService, useValue: studentServiceMock },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: id ?? undefined })
            }
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(StudentFormComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
  };

  it('should create student when form is valid and not edit mode', async () => {
    await createComponent(null);
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    studentServiceMock.create.mockReturnValue(of({ id: 1 }));

    fixture.detectChanges();

    component.form.patchValue({
      firstName: 'Alice',
      lastName: 'Martin',
      email: 'alice@mail.com'
    });

    component.onSubmit();

    expect(studentServiceMock.create).toHaveBeenCalledWith({
      firstName: 'Alice',
      lastName: 'Martin',
      email: 'alice@mail.com'
    });
    expect(navigateSpy).toHaveBeenCalledWith(['/students']);
  });

  it('should load and update student in edit mode', async () => {
    await createComponent('1');
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    studentServiceMock.getById.mockReturnValue(of({
      id: 1,
      firstName: 'Alice',
      lastName: 'Martin',
      email: 'alice@mail.com'
    }));
    studentServiceMock.update.mockReturnValue(of({ id: 1 }));

    fixture.detectChanges();

    component.form.patchValue({
      firstName: 'Alice',
      lastName: 'Durand',
      email: 'alice.updated@mail.com'
    });

    component.onSubmit();

    expect(studentServiceMock.getById).toHaveBeenCalledWith(1);
    expect(studentServiceMock.update).toHaveBeenCalledWith(1, {
      firstName: 'Alice',
      lastName: 'Durand',
      email: 'alice.updated@mail.com'
    });
    expect(navigateSpy).toHaveBeenCalledWith(['/students']);
  });

  it('should set error message on create error', async () => {
    await createComponent(null);
    studentServiceMock.create.mockReturnValue(throwError(() => ({ error: { message: 'Create failed' } })));

    fixture.detectChanges();

    component.form.patchValue({
      firstName: 'Alice',
      lastName: 'Martin',
      email: 'alice@mail.com'
    });

    component.onSubmit();

    expect(component.errorMessage).toBe('Create failed');
  });
});
