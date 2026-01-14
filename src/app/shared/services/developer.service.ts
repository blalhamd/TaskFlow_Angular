import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { PagesResult } from '../interfaces/PagesResult';
import { DeveloperViewModel } from '../interfaces/developer-view.model';
import { environment } from '../../../environments/environment.development';
import { DeveloperViewViewModel } from '../interfaces/Developer-View-View-Model';
import { CreateDeveloperRequest } from '../interfaces/Create-Developer-Request ';
import { UpdateDeveloperRequest } from '../interfaces/Update-Developer-Request';

@Injectable({
  providedIn: 'root',
})
export class DeveloperService {
  private readonly baseUrl: string = `${environment.baseDomain}/api/v1/Developers`;
  constructor(private http: HttpClient) {}

  getDevelopers(
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<PagesResult<DeveloperViewModel>> {
    const httpParams = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);
    return this.http
      .get<PagesResult<DeveloperViewModel>>(this.baseUrl, {
        params: httpParams,
      })
      .pipe(catchError(this.handleHttpError));
  }

  getById(id: string): Observable<DeveloperViewViewModel> {
    return this.http
      .get<DeveloperViewViewModel>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleHttpError));
  }

  createDeveloper(request: CreateDeveloperRequest): Observable<boolean> {
    const formData = new FormData();
    formData.append('fullName', request.fullName);
    formData.append('email', request.email);
    formData.append('age', request.age.toString());
    formData.append('jobTitle', request.jobTitle);
    formData.append('password', request.password);
    formData.append('yearOfExperience', request.yearOfExperience.toString());
    formData.append('jobLevel', request.jobLevel);

    if (request.imagePath) {
      formData.append('imagePath', request.imagePath);
    }
    return this.http
      .post<boolean>(this.baseUrl, formData)
      .pipe(catchError(this.handleHttpError));
  }

  updateDeveloper(request: UpdateDeveloperRequest): Observable<boolean> {
    const formData = new FormData();
    if (request.id) {
      formData.append('id', request.id);
    }
    formData.append('fullName', request.fullName);
    formData.append('age', request.age.toString());
    formData.append('jobTitle', request.jobTitle);
    formData.append('yearOfExperience', request.yearOfExperience.toString());
    formData.append('jobLevel', request.jobLevel);

    if (request.imagePath) {
      formData.append('imagePath', request.imagePath);
    }
    return this.http
      .put<boolean>(this.baseUrl, formData)
      .pipe(catchError(this.handleHttpError));
  }

  deleteDeveloper(id: string): Observable<boolean> {
    return this.http
      .delete<boolean>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleHttpError));
  }

  // ** 🔹 Centralized error handler */

  // private handleError(error: HttpErrorResponse) {
  //   const message = error.error?.message || 'Unexpected error occurred.';
  //   console.error('DeveloperService Error:', message);
  //   return throwError(() => new Error(message));
  // }

  private handleHttpError(error: HttpErrorResponse) {
    let message = 'An unexpected error occurred.';
    console.log(`from service: ${error}`);
    console.log(`from service2: ${error.error}`);
    if (error.status === 0) {
      message =
        'Unable to connect to the server. Please check your internet connection.';
    } else if (error.status === 404) {
      message = 'Developer not found.';
    } else if (error.status >= 500) {
      message = 'Server error. Please try again later.';
    } else if (error.error?.message) {
      message = error.error.message;
    }

    console.error('HTTP Error:', error);
    return throwError(() => new Error(message));
  }
}
