import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../shared/services/task.service';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskProgress } from '../../../shared/interfaces/TaskEntity-View-Model';
import { UpdateTaskEntity } from '../../../shared/interfaces/Update-TaskEntity';

@Component({
  selector: 'app-update-task',
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.css',
})
export class UpdateTaskComponent implements OnInit {
  form!: FormGroup;
  documentFile: File | null = null;
  documentName = '';
  existingDocumentUrl: string | null = null;
  existingDocumentName: string | null = null;
  successMsg = '';
  errorMsg = '';
  isLoading = false;
  progress: TaskProgress[] = Object.values(TaskProgress);
  taskId: string | null = null;
  assignedTo = '';

  constructor(
    private taskService: TaskService,
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.buildForm();
    this.loadTask();
  }

  buildForm(): void {
    this.form = this.fb.group({
      startAt: [null, Validators.required],
      endAt: [null, Validators.required],
      content: [null],
      progress: [null, Validators.required],
    });
  }

  loadTask() {
    this.route.paramMap.subscribe({
      next: (res) => {
        this.taskId = res.get('id');
        if (!this.taskId) {
          this.errorMsg = 'Task ID not found in route';
          return;
        }
        this.fetchTask(this.taskId);
      },
      error: (err) => {
        this.errorMsg = err.message || 'Error while reading route params';
      },
    });
  }

  private fetchTask(taskId: string) {
    this.taskService.getTaskById(taskId).subscribe({
      next: (taskVM) => {
        const formattedStartAt = this.formatDateForInput(taskVM.startAt);
        const formattedEndAt = this.formatDateForInput(taskVM.endAt);
        this.form.patchValue({
          ...taskVM,
          startAt: formattedStartAt,
          endAt: formattedEndAt,
        });
        this.assignedTo = taskVM.assignedToDeveloperId;

        // Handle existing document
        if (taskVM.document) {
          this.existingDocumentUrl = taskVM.document;
          this.existingDocumentName = this.extractFileName(taskVM.document);
        }
      },
      error: (err) => {
        this.errorMsg = err.message || 'Error fetching task';
      },
    });
  }

  extractFileName(url: string): string {
    return url.split('/').pop() || 'Document';
  }

  removeExistingDocument() {
    this.existingDocumentUrl = null;
    this.existingDocumentName = null;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.documentFile = input.files[0];
      this.documentName = this.documentFile.name;
      // If user selects a new file, clear the old one
      this.existingDocumentUrl = null;
    }
  }

  onSubmit(): void {
    if (this.form.invalid || !this.taskId) return;

    this.isLoading = true;
    const formValue = this.form.value;

    const payload: UpdateTaskEntity = {
      id: this.taskId,
      ...formValue,
      startAt: this.formatDateForBackend(formValue.startAt),
      endAt: this.formatDateForBackend(formValue.endAt),
      assignedToDeveloperId: this.assignedTo,
      document: this.documentFile, // null if not changed
    };

    this.taskService.updateTaskDetails(payload).subscribe({
      next: (taskVM) => {
        this.successMsg = 'Task updated successfully!';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/details', taskVM.id]), 1500);
      },
      error: (err) => {
        this.errorMsg = err.message || 'Error updating task.';
        this.isLoading = false;
      },
    });
  }

  formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  formatDateForBackend(localValue: string): string {
    const localDate = new Date(localValue);
    return localDate.toISOString();
  }
}
