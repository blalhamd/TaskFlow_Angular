import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../../shared/services/task.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CreateTaskEntity } from '../../../shared/interfaces/Create-TaskEntity';
import { TaskEntityViewModel } from '../../../shared/interfaces/TaskEntity-View-Model';

@Component({
  selector: 'app-assign-task',
  templateUrl: './assign-task.component.html',
  styleUrl: './assign-task.component.css',
})
export class AssignTaskComponent implements OnInit {
  form!: FormGroup;
  isLoading = false;
  successMsg = '';
  errorMsg = '';
  documentFile: File | null = null;
  documentName = '';
  developerId: string | null = '';

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private taskService: TaskService,
    private route: ActivatedRoute
  ) {}

  get startAt() {
    return this.form.get('startAt');
  }
  get endAt() {
    return this.form.get('endAt');
  }

  ngOnInit(): void {
    this.buildForm();
    this.extractDeveloperId();
  }

  private extractDeveloperId(): void {
    this.route.paramMap.subscribe((params) => {
      this.developerId = params.get('id');
      if (!this.developerId) return;
    });
  }

  private buildForm(): void {
    this.form = this.fb.group({
      startAt: ['', Validators.required],
      endAt: ['', Validators.required],
      content: [''],
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.documentFile = input.files[0];
      this.documentName = this.documentFile.name;
    }
  }

  onSubmit(): void {
    if (this.form.invalid || !this.developerId) return;

    this.isLoading = true;

    const payload: CreateTaskEntity = {
      ...this.form.value,
      assignedToDeveloperId: this.developerId,
      document: this.documentFile, // attach file here
    };

    this.taskService.assignTaskEntity(payload).subscribe({
      next: (res: TaskEntityViewModel) => {
        this.isLoading = false;
        this.successMsg = '✅ Task assigned successfully!';
        setTimeout(() => this.router.navigate(['/details', res.id]), 1500);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMsg = err.message || '❌ Error assigning task.';
      },
    });
  }
}
