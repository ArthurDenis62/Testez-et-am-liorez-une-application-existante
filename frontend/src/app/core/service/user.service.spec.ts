import { TestBed } from '@angular/core/testing';

import { UserService } from './user.service';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

describe('UserService', () => {
  let service: UserService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
      ]
    });
    service = TestBed.inject(UserService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call POST /api/register', () => {
    const payload = {
      firstName: 'John',
      lastName: 'Doe',
      login: 'john',
      password: 'password'
    };

    service.register(payload).subscribe();

    const request = httpTestingController.expectOne('/api/register');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(payload);
    request.flush({});
  });

  it('should call POST /api/login and return text token', () => {
    const payload = {
      login: 'john',
      password: 'password'
    };

    let result = '';

    service.login(payload).subscribe((token) => {
      result = token;
    });

    const request = httpTestingController.expectOne('/api/login');
    expect(request.request.method).toBe('POST');
    expect(request.request.responseType).toBe('text');
    expect(request.request.body).toEqual(payload);
    request.flush('jwt-token');

    expect(result).toBe('jwt-token');
  });
});
