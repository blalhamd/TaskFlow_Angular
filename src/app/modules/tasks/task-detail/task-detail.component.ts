import { Component, OnDestroy, OnInit } from '@angular/core';
import { TaskService } from '../../../shared/services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  TaskEntityViewModel,
  TaskProgress,
} from '../../../shared/interfaces/TaskEntity-View-Model';
import { Subscription } from 'rxjs';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.css',
})
export class TaskDetailComponent implements OnInit, OnDestroy {
  isLoading: boolean = false;
  errorMsg: string = '';
  task?: TaskEntityViewModel;
  progress: TaskProgress[] = Object.values(TaskProgress);
  private subscription?: Subscription;
  constructor(
    private taskService: TaskService,
    private route: ActivatedRoute,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadDeveloper();
  }

  loadDeveloper() {
    this.isLoading = true;
    this.subscription = this.route.paramMap.subscribe({
      next: (res) => {
        const taskId = res.get('id');
        if (!taskId) {
          this.isLoading = false;
          this.errorMsg = 'Task ID not found in route.';
          return;
        } else this.fetchTaskDetail(taskId);
      },
      error: (err) => {
        this.errorMsg = err.messagge || 'Task Id not found in route';
      },
    });
  }

  isAdmin(): boolean {
    return this.authService.hasRole(['Admin']);
  }

  isDeveloper(): boolean {
    return this.authService.hasRole(['Developer']);
  }

  private fetchTaskDetail(taskId: string): void {
    this.taskService.getTaskById(taskId).subscribe({
      next: (taskVM) => {
        this.task = taskVM;
        this.isLoading = false;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg = err.message || 'error occurs';
      },
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }
}
