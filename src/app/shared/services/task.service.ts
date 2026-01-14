import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { CreateTaskEntity } from '../interfaces/Create-TaskEntity';
import { TaskEntityViewModel } from '../interfaces/TaskEntity-View-Model';
import { environment } from '../../../environments/environment.development';
import { PagesResult } from '../interfaces/PagesResult';
import { UpdateTaskEntity } from '../interfaces/Update-TaskEntity';
import { CreateCommentRequest } from '../interfaces/Create-comment-request';
import { CommentViewModel } from '../interfaces/comment-view-model';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly baseUrlV1: string = `${environment.baseDomain}/api/v1/Tasks`;
  constructor(private http: HttpClient) {}

  assignTaskEntity(model: CreateTaskEntity): Observable<TaskEntityViewModel> {
    var form = new FormData();
    form.append('startAt', model.startAt);
    form.append('endAt', model.endAt);
    form.append('assignedToDeveloperId', model.assignedToDeveloperId);
    if (model.content) {
      form.append('content', model.content);
    }
    if (model.document) {
      form.append('document', model.document);
    }
    return this.http
      .post<TaskEntityViewModel>(this.baseUrlV1, form)
      .pipe(catchError(this.handleHttpError));
  }

  changeTaskStatus(taskId: string, progress: string): Observable<boolean> {
    return this.http
      .patch<boolean>(
        `${this.baseUrlV1}/${taskId}/status?progress=${progress}`,
        null
      )
      .pipe(catchError(this.handleHttpError));
  }

  deleteTaskById(taskId: string): Observable<boolean> {
    return this.http
      .delete<boolean>(`${this.baseUrlV1}/${taskId}`)
      .pipe(catchError(this.handleHttpError));
  }

  getTaskById(taskId: string): Observable<TaskEntityViewModel> {
    return this.http
      .get<TaskEntityViewModel>(`${this.baseUrlV1}/${taskId}`)
      .pipe(catchError(this.handleHttpError));
  }

  getDeveloperTasks(
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<PagesResult<TaskEntityViewModel>> {
    const params = this.buildPaginationParams(pageNumber, pageSize);
    return this.http
      .get<PagesResult<TaskEntityViewModel>>(`${this.baseUrlV1}/developer`, {
        params,
      })
      .pipe(catchError(this.handleHttpError));
  }

  getAdminTasks(
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<PagesResult<TaskEntityViewModel>> {
    const params = this.buildPaginationParams(pageNumber, pageSize);
    return this.http
      .get<PagesResult<TaskEntityViewModel>>(`${this.baseUrlV1}/admin`, {
        params,
      })
      .pipe(catchError(this.handleHttpError));
  }

  getTasksByStatus(
    progress: string,
    pageNumber: number = 1,
    pageSize: number = 10
  ): Observable<PagesResult<TaskEntityViewModel>> {
    const params = this.buildPaginationParams(pageNumber, pageSize, {
      progress,
    });
    return this.http
      .get<PagesResult<TaskEntityViewModel>>(`${this.baseUrlV1}/by-status`, {
        params,
      })
      .pipe(catchError(this.handleHttpError));
  }

  updateTaskDetails(
    request: UpdateTaskEntity
  ): Observable<TaskEntityViewModel> {
    var form = new FormData();
    form.append('id', request.id);
    form.append('startAt', request.startAt);
    form.append('endAt', request.endAt);
    form.append('progress', request.progress);
    form.append('assignedToDeveloperId', request.assignedToDeveloperId);
    if (request.content) {
      form.append('content', request.content);
    }
    if (request.document) {
      form.append('document', request.document);
    }
    return this.http
      .put<TaskEntityViewModel>(this.baseUrlV1, form)
      .pipe(catchError(this.handleHttpError));
  }

  createComment(
    taskId: string,
    request: CreateCommentRequest
  ): Observable<boolean> {
    return this.http
      .post<boolean>(`${this.baseUrlV1}/${taskId}/comment`, request)
      .pipe(catchError(this.handleHttpError));
  }

  GetCommentsForTask(taskId: string): Observable<CommentViewModel[]> {
    return this.http.get<CommentViewModel[]>(
      `${this.baseUrlV1}/${taskId}/comments`
    );
  }

  // 🔹 Helper to build pagination params dynamically
  private buildPaginationParams(
    pageNumber: number,
    pageSize: number,
    extraParams?: Record<string, string>
  ): HttpParams {
    let params = new HttpParams()
      .set('pageNumber', pageNumber)
      .set('pageSize', pageSize);
    if (extraParams) {
      for (const key in extraParams) {
        if (extraParams[key]) params = params.set(key, extraParams[key]);
      }
    }
    return params;
  }

  private handleHttpError(error: HttpErrorResponse) {
    let message = 'An unexpected error occurred.';
    if (error.status === 0) {
      message =
        'Unable to connect to the server. Please check your internet connection.';
    } else if (error.status === 404) {
      message = 'Task not found.';
    } else if (error.status >= 500) {
      message = 'Server error. Please try again later.';
    } else if (error.error?.message) {
      message = error.error.message;
    }

    console.error('HTTP Error:', error);
    return throwError(() => new Error(message));
  }
}
