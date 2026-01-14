import { Component, OnInit } from '@angular/core';
import { DeveloperService } from '../../../../shared/services/developer.service';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CreateDeveloperRequest } from '../../../../shared/interfaces/Create-Developer-Request ';
import { JobLevel } from '../../../../shared/interfaces/developer-view.model';

@Component({
  selector: 'app-developer-create',
  templateUrl: './developer-create.component.html',
  styleUrl: './developer-create.component.css',
})
export class DeveloperCreateComponent implements OnInit {
  form!: FormGroup;
  levels = Object.values(JobLevel);
  isLoading = false;
  message = { success: '', error: '' };
  imagePreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private developerService: DeveloperService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.buildForm();
  }

  private buildForm(): void {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      fullName: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(18)]],
      imagePath: [null],
      jobTitle: ['', Validators.required],
      yearOfExperience: [null, Validators.required],
      jobLevel: ['', Validators.required],
    });
  }

  // Property getters to avoid repetition
  get email() {
    return this.form.get('email');
  }
  get password() {
    return this.form.get('password');
  }
  get fullName() {
    return this.form.get('fullName');
  }
  get age() {
    return this.form.get('age');
  }
  get jobTitle() {
    return this.form.get('jobTitle');
  }
  get yearOfExperience() {
    return this.form.get('yearOfExperience');
  }
  get jobLevel() {
    return this.form.get('jobLevel');
  }
  get imagePath() {
    return this.form.get('imagePath');
  }

  // Handle Image Upload + Preview
  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.imagePath?.setValue(file);
      const reader = new FileReader();
      reader.onload = () => (this.imagePreview = reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  onSubmit(): void {
    console.log(this.form.value);
    if (this.form.invalid) return;

    this.isLoading = true;
    const payload: CreateDeveloperRequest = this.form.value;

    this.developerService.createDeveloper(payload).subscribe({
      next: () => {
        this.message.success = 'Developer created successfully!';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/developers']), 1500);
      },
      error: (err) => {
        this.message.error =
          err?.error?.message || 'Failed to create developer.';
        this.isLoading = false;
      },
    });
  }

  reset(): void {
    this.form.reset();
    this.imagePreview = null;
    this.message = { success: '', error: '' };
  }
}
