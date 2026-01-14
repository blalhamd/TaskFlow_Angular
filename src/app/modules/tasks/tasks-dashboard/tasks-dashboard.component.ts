import { Component, OnInit } from '@angular/core';
import {
  TaskEntityViewModel,
  TaskProgress,
} from '../../../shared/interfaces/TaskEntity-View-Model';
import { TaskService } from '../../../shared/services/task.service';
import { Router } from '@angular/router';
import { AuthService } from '../../../shared/services/auth.service';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-tasks-dashboard',
  templateUrl: './tasks-dashboard.component.html',
  styleUrl: './tasks-dashboard.component.css',
})
export class TasksDashboardComponent implements OnInit {
  tasks: TaskEntityViewModel[] = [];
  progress = Object.values(TaskProgress);
  form!: FormGroup;

  pageNumber = 1;
  pageSize = 10;
  totalPages = 0;
  hasForward = false;
  hasPrevious = false;

  isLoading = false;
  errorMsg = '';
  successMsg = '';

  constructor(
    private taskService: TaskService,
    private router: Router,
    private fb: FormBuilder,
    private authService: AuthService
  ) {
    if (!this.authService.hasRole(['Admin'])) {
      this.router.navigate(['/assignments']);
    }
  }

  ngOnInit(): void {
    this.buildForm();
    this.loadTasks();
  }

  buildForm(): void {
    this.form = this.fb.group({
      progress: [''],
    });
  }

  loadTasks(filterProgress?: string): void {
    this.isLoading = true;
    const request$ = filterProgress
      ? this.taskService.getTasksByStatus(
          filterProgress,
          this.pageNumber,
          this.pageSize
        )
      : this.taskService.getAdminTasks(this.pageNumber, this.pageSize);

    request$.subscribe({
      next: (res) => {
        Object.assign(this, {
          tasks: res.items,
          pageNumber: res.pageNumber,
          totalPages: res.totalPages,
          hasForward: res.hasForward,
          hasPrevious: res.hasPrevious,
          isLoading: false,
          errorMsg: '',
        });
      },
      error: (err) => {
        this.errorMsg = err.message || 'Error loading tasks.';
        this.isLoading = false;
      },
    });
  }

  onSubmit(): void {
    const progress = this.form.value.progress;
    this.pageNumber = 1;
    this.loadTasks(progress);
  }

  nextPage(): void {
    if (this.hasForward) {
      this.pageNumber++;
      this.loadTasks(this.form.value.progress);
    }
  }

  previousPage(): void {
    if (this.hasPrevious) {
      this.pageNumber--;
      this.loadTasks(this.form.value.progress);
    }
  }

  goToDetails(id: string): void {
    this.router.navigate(['/details', id]);
  }

  goToUpdate(id: string): void {
    this.router.navigate(['/update', id]);
  }

  onDelete(id: string): void {
    if (!confirm('Are you sure you want to delete this task?')) return;

    this.taskService.deleteTaskById(id).subscribe({
      next: () => {
        this.successMsg = 'Task deleted successfully.';
        this.loadTasks(this.form.value.progress);
      },
      error: (err) => {
        this.errorMsg = err.message || 'Error deleting task.';
      },
    });
  }

  trackByTaskId(_: number, task: TaskEntityViewModel): string {
    return task.id;
  }
}
