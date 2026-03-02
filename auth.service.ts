import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiResponse } from '../../models/api-response.model';
import { Customer, LoginRequest, CustomerRegistrationRequest, LoggedInUser } from '../../models/customer.model';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private apiUrl = `${environment.apiUrl}/api/customers`;
  private SESSION_KEY = 'trainapp_user';

  constructor(private http: HttpClient, private router: Router) {}

  login(request: LoginRequest): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(`${this.apiUrl}/login`, request).pipe(
      tap(res => {
        if (res.success && res.data) {
          const user: LoggedInUser = {
            customerId: res.data.customerId,
            customerName: res.data.customerName,
            email: res.data.email,
            role: res.data.role
          };
          localStorage.setItem(this.SESSION_KEY, JSON.stringify(user));
        }
      })
    );
  }

  register(request: CustomerRegistrationRequest): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(`${this.apiUrl}/register`, request);
  }

  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
    this.router.navigate(['/login']);
  }

  getLoggedInUser(): LoggedInUser | null {
    const stored = localStorage.getItem(this.SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  }

  isLoggedIn(): boolean {
    return !!this.getLoggedInUser();
  }

  isAdmin(): boolean {
    const user = this.getLoggedInUser();
    return user?.role === 'ADMIN';
  }

  isCustomer(): boolean {
    const user = this.getLoggedInUser();
    return user?.role === 'CUSTOMER';
  }

  getCurrentUserId(): number | null {
    return this.getLoggedInUser()?.customerId ?? null;
  }
}
