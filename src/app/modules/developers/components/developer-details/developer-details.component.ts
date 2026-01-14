import { DeveloperViewViewModel } from './../../../../shared/interfaces/Developer-View-View-Model';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DeveloperService } from '../../../../shared/services/developer.service';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { TaskEntityViewModel } from '../../../../shared/interfaces/TaskEntity-View-Model';
import { FormBuilder, FormGroup } from '@angular/forms';
import { TaskService } from '../../../../shared/services/task.service';
import { CreateCommentRequest } from '../../../../shared/interfaces/Create-comment-request';
import { CommentViewModel } from '../../../../shared/interfaces/comment-view-model';
import { SignalrService } from '../../../../shared/services/signalr.service';

@Component({
  selector: 'app-developer-details',
  templateUrl: './developer-details.component.html',
  styleUrl: './developer-details.component.css',
})
export class DeveloperDetailsComponent implements OnInit, OnDestroy {
  developer?: DeveloperViewViewModel;
  errorMessage = '';
  isLoading = false;
  form!: FormGroup;
  comments: CommentViewModel[] = [];
  appear: boolean = false;
  private subscription?: Subscription;

  constructor(
    private developerService: DeveloperService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private taskService: TaskService,
    private signal: SignalrService
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadDeveloper();
    this.subscription = this.signal.assigntask$.subscribe((taskVM) => {
      console.log(`receive taskVM ${taskVM}`);
      if (taskVM) {
        this.showNewTask(taskVM);
      }
    });
  }

  loadDeveloper(): void {
    this.isLoading = true;

    this.subscription = this.route.paramMap.subscribe({
      next: (params) => {
        const id = params.get('id');
        if (!id) {
          this.handleError('Developer ID not found in route.');
          return;
        }

        this.fetchDeveloper(id);
      },
      error: (err) => this.handleError(err.message),
    });
  }

  buildForm(): void {
    this.form = this.fb.group({
      content: [null],
    });
  }

  onSubmit(taskId: string) {
    if (this.form.valid) {
      const payload: CreateCommentRequest = {
        ...this.form.value,
      };
      console.log(payload);
      this.taskService.createComment(taskId, payload).subscribe({
        next: () => {
          this.form.reset();
          this.getComments(taskId);
        },
        error: (err) => (this.errorMessage = err.message || 'error occurs'),
      });
    }
  }

  getComments(taskId: string) {
    this.appear = true;
    if (taskId) {
      this.taskService.GetCommentsForTask(taskId).subscribe({
        next: (res) => {
          this.comments = res;
        },
        error: (err) => (this.errorMessage = err.message || 'error occurs'),
      });
    }
  }

  onAppear() {
    this.appear = false;
  }

  private fetchDeveloper(id: string): void {
    this.developerService.getById(id).subscribe({
      next: (res) => {
        console.log(res);
        this.developer = res;
        this.isLoading = false;
      },
      error: (err) => this.handleError(err.message),
    });
  }

  trackByTaskId(_: number, task: TaskEntityViewModel): string {
    return task.id;
  }

  trackByComment(_: number, comment: CommentViewModel): number {
    return comment.id;
  }

  showNewTask(taskVm: TaskEntityViewModel) {
    console.log(`show new task: ${taskVm}`);
    const exists = this.developer?.assignedTasks.some(
      (t) => t.id === taskVm.id
    );
    if (exists) return;
    if (this.developer) {
      this.developer.assignedTasks = [...this.developer.assignedTasks, taskVm];
    }
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  private handleError(msg: string): void {
    this.isLoading = false;
    this.errorMessage =
      msg || 'An error occurred while loading developer data.';
  }
}
