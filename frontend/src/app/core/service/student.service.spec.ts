import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ]
    });

    service = TestBed.inject(StudentService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should call GET /api/students', () => {
    service.getAll().subscribe();

    const request = httpTestingController.expectOne('/api/students');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should call GET /api/students/:id', () => {
    service.getById(1).subscribe();

    const request = httpTestingController.expectOne('/api/students/1');
    expect(request.request.method).toBe('GET');
    request.flush({ id: 1, firstName: 'Alice', lastName: 'Martin', email: 'alice@mail.com' });
  });

  it('should call POST /api/students', () => {
    const payload = { firstName: 'Alice', lastName: 'Martin', email: 'alice@mail.com' };

    service.create(payload).subscribe();

    const request = httpTestingController.expectOne('/api/students');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({ id: 1, ...payload });
  });

  it('should call PUT /api/students/:id', () => {
    const payload = { firstName: 'Alice', lastName: 'Durand', email: 'alice.updated@mail.com' };

    service.update(1, payload).subscribe();

    const request = httpTestingController.expectOne('/api/students/1');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual(payload);
    request.flush({ id: 1, ...payload });
  });

  it('should call DELETE /api/students/:id', () => {
    service.delete(1).subscribe();

    const request = httpTestingController.expectOne('/api/students/1');
    expect(request.request.method).toBe('DELETE');
    request.flush({});
  });
});
