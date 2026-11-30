import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';
import { API_URL } from './api.service';

const TOKEN_KEY = 'bankease_token';

/** Login, registration and the saved token. */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  get token() {
    return localStorage.getItem(TOKEN_KEY);
  }

  login(body: { email: string; password: string }) {
    return this.authenticate('login', body);
  }

  register(body: { fullName: string; email: string; password: string }) {
    return this.authenticate('register', body);
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    this.router.navigate(['/login']);
  }

  private authenticate(path: string, body: object) {
    return this.http
      .post<{ token: string }>(`${API_URL}/auth/${path}`, body)
      .pipe(tap((res) => localStorage.setItem(TOKEN_KEY, res.token)));
  }
}
