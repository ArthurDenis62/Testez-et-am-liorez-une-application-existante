import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { of } from 'rxjs';
import { authInterceptor } from './auth.interceptor';

describe('authInterceptor', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('should keep request unchanged when no token exists', () => {
    const request = new HttpRequest('GET', '/api/students');
    const next: HttpHandlerFn = jest.fn(() => of({} as any));

    authInterceptor(request, next).subscribe();

    expect(next).toHaveBeenCalledWith(request);
  });

  it('should add Authorization header when token exists', () => {
    localStorage.setItem('token', 'jwt-token');

    const request = new HttpRequest('GET', '/api/students');
    const next = jest.fn((req: HttpRequest<unknown>) => {
      expect(req.headers.get('Authorization')).toBe('Bearer jwt-token');
      return of({} as any);
    });

    authInterceptor(request, next).subscribe();

    expect(next).toHaveBeenCalled();
  });
});
