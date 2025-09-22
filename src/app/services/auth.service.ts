import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://tuservidorapi.com/api';
  private tokenKey = 'auth-token';
  private _isLoggedIn = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this._isLoggedIn.asObservable();

  constructor(private http: HttpClient) {
    const token = localStorage.getItem(this.tokenKey);
    this._isLoggedIn.next(!!token);
  }

login(email: string, password: string) {
  // Token de prueba para desarrollo
  const fakeToken = 'fake-jwt-token-para-pruebas';
  localStorage.setItem(this.tokenKey, fakeToken);
  this._isLoggedIn.next(true);

  // Retornamos un observable que simula la respuesta del servidor
  return new BehaviorSubject({ token: fakeToken }).asObservable();
}


  logout() {
    localStorage.removeItem(this.tokenKey);
    this._isLoggedIn.next(false);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getAuthHeaders(): HttpHeaders {
    const token = this.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }
}