import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ChangePasswordRequest } from '../interfaces/Change-Password-Request';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly baseUrl: string = `${environment.baseDomain}/api/Accounts`;
  constructor(private http: HttpClient) {}

  changePassword(request: ChangePasswordRequest): Observable<boolean> {
    return this.http.post<boolean>(`${this.baseUrl}/change-password`, request);
  }
}
