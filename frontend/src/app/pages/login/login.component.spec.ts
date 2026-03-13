import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of, throwError } from 'rxjs';

import { LoginComponent } from './login.component';
import { UserService } from '../../core/service/user.service';

class UserServiceMock {
  login = jest.fn();
}

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let userServiceMock: UserServiceMock;
  let router: Router;

  beforeEach(async () => {
    userServiceMock = new UserServiceMock();

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter([]),
        { provide: UserService, useValue: userServiceMock },
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not call login when form is invalid', () => {
    component.onSubmit();

    expect(userServiceMock.login).not.toHaveBeenCalled();
  });

  it('should store token and navigate on successful login', fakeAsync(() => {
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
    userServiceMock.login.mockReturnValue(of('jwt-token'));

    component.loginForm.patchValue({ login: 'john', password: 'password' });
    component.onSubmit();
    tick();

    expect(userServiceMock.login).toHaveBeenCalledWith({ login: 'john', password: 'password' });
    expect(localStorage.getItem('token')).toBe('jwt-token');
    expect(navigateSpy).toHaveBeenCalledWith(['/students']);
    expect(component.errorMessage).toBe('');
  }));

  it('should show error message on failed login', fakeAsync(() => {
    userServiceMock.login.mockReturnValue(throwError(() => ({ error: { message: 'Invalid credentials' } })));

    component.loginForm.patchValue({ login: 'john', password: 'bad' });
    component.onSubmit();
    tick();

    expect(component.errorMessage).toBe('Invalid credentials');
    expect(component.isLoading).toBe(false);
  }));
});
