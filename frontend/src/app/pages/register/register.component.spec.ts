import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { RegisterComponent } from './register.component';
import { provideHttpClient } from '@angular/common/http';
import { UserService } from '../../core/service/user.service';

class UserMockService {
  register = jest.fn();
}

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;
  let userMockService: UserMockService;

  beforeEach(async () => {
    userMockService = new UserMockService();

    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(),
        { provide: UserService, useValue: userMockService },
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    jest.spyOn(window, 'alert').mockImplementation(() => undefined);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not call register when form is invalid', () => {
    component.onSubmit();

    expect(userMockService.register).not.toHaveBeenCalled();
  });

  it('should call register when form is valid', () => {
    userMockService.register.mockReturnValue(of({}));

    component.registerForm.patchValue({
      firstName: 'John',
      lastName: 'Doe',
      login: 'john',
      password: 'password'
    });

    component.onSubmit();

    expect(userMockService.register).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      login: 'john',
      password: 'password'
    });
  });

  it('should set error message when API call fails', () => {
    userMockService.register.mockReturnValue(throwError(() => ({ error: { message: 'Register failed' } })));

    component.registerForm.patchValue({
      firstName: 'John',
      lastName: 'Doe',
      login: 'john',
      password: 'password'
    });

    component.onSubmit();

    expect(component.errorMessage).toBe('Register failed');
  });
});
