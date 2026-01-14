import { Component, OnInit } from '@angular/core';
import {
  TaskEntityViewModel,
  TaskProgress,
} from '../../../shared/interfaces/TaskEntity-View-Model';
import { TaskService } from '../../../shared/services/task.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css',
})
export class TasksComponent implements OnInit {
  tasks: TaskEntityViewModel[] = [];
  progress: TaskProgress[] = Object.values(TaskProgress);
  pageNumber: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  totalCount: number = 0;
  hasForward: boolean = false;
  hasPrevious: boolean = false;
  searchValue: string = '';
  errorMsg: string = '';
  successMsg: string = '';
  isLoading: boolean = false;
  constructor(private taskService: TaskService, private router: Router) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.taskService
      .getDeveloperTasks(this.pageNumber, this.pageSize)
      .subscribe({
        next: (res) => {
          this.tasks = res.items;
          this.pageNumber = res.pageNumber;
          this.pageSize = res.pageSize;
          this.totalPages = res.totalPages;
          this.totalCount = res.totalCount;
          this.hasForward = res.hasForward;
          this.hasPrevious = res.hasPrevious;
          this.isLoading = false;
        },
        error: (err) => {
          console.log(err.message || 'Error occurs');
          this.errorMsg = err.message;
          this.isLoading = false;
        },
      });
  }

  trackDeveloper(index: number, item: TaskEntityViewModel): string {
    return item.id;
  }

  nextPage() {
    if (this.hasForward) {
      this.pageNumber++;
      this.loadTasks();
    }
  }

  previousPage() {
    if (this.hasPrevious) {
      this.pageNumber--;
      this.loadTasks();
    }
  }

  // if backend supports search
  onSearchChange(value: string) {
    this.searchValue = value.trim();
    this.pageNumber = 1;
    // Optionally call API if backend supports search
  }

  goToDetails(taskId: string): void {
    this.router.navigate(['/details', taskId]);
  }

  trackByTaskId(_: number, task: TaskEntityViewModel): string {
    return task.id;
  }

  changeTaskStatus(event: Event, taskId: string) {
    const selectElement = event.target as HTMLSelectElement;
    const progress = selectElement.value;

    this.taskService.changeTaskStatus(taskId, progress).subscribe({
      next: (res) => {
        this.successMsg = 'Task updated successfully';
        this.loadTasks();
        setTimeout(() => (this.successMsg = ''), 3000);
      },
      error: (err) => {
        console.log(Error(err.message));
        this.errorMsg = err.message || 'error occurs';
        setTimeout(() => (this.errorMsg = ''), 3000);
      },
    });
  }
}
