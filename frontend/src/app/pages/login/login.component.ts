import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { errorMessage } from '../../core/api.service';
import { AuthService } from '../../core/auth.service';
import { IconComponent } from '../../shared/icon.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, IconComponent],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  isRegister = false;
  fullName = '';
  email = '';
  password = '';
  showPassword = false;
  error = '';
  busy = false;

  toggleMode() {
    this.isRegister = !this.isRegister;
    this.error = '';
  }

  submit() {
    this.busy = true;
    this.error = '';
    const { fullName, email, password } = this;
    const request = this.isRegister
      ? this.auth.register({ fullName, email, password })
      : this.auth.login({ email, password });

    request.subscribe({
      next: () => this.router.navigate(['/']),
      error: (e: HttpErrorResponse) => {
        this.error = errorMessage(e);
        this.busy = false;
      },
    });
  }
}
