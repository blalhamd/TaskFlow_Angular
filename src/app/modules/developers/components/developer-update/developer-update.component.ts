import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DeveloperService } from '../../../../shared/services/developer.service';
import { ActivatedRoute, Router } from '@angular/router';
import { JobLevel } from '../../../../shared/interfaces/developer-view.model';
import { UpdateDeveloperRequest } from '../../../../shared/interfaces/Update-Developer-Request';

@Component({
  selector: 'app-developer-update',
  templateUrl: './developer-update.component.html',
  styleUrl: './developer-update.component.css',
})
export class DeveloperUpdateComponent implements OnInit {
  form!: FormGroup;
  levels = Object.values(JobLevel);
  isLoading = false;
  message = { success: '', error: '' };
  imagePreview: string | null = null;
  id!: string | null;

  constructor(
    private fb: FormBuilder,
    private developerService: DeveloperService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadDeveloperData();
  }

  /** ----------------- FORM INITIALIZATION ----------------- */
  private initializeForm(): void {
    this.form = this.fb.group({
      fullName: ['', Validators.required],
      age: [null, [Validators.required, Validators.min(18)]],
      imagePath: [null],
      jobTitle: ['', Validators.required],
      yearOfExperience: [null, Validators.required],
      jobLevel: ['', Validators.required],
    });
  }

  /** ----------------- LOAD EXISTING DATA ----------------- */
  private loadDeveloperData(): void {
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id');
      if (!this.id) return;

      this.developerService.getById(this.id).subscribe({
        next: (res) => this.form.patchValue(res),
        error: (err) => {
          console.error(err);
          this.message.error = err.message || 'Failed to load developer data.';
        },
      });
    });
  }

  // Property getters to avoid repetition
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

  /** ----------------- IMAGE UPLOAD ----------------- */
  onFileSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (!file) return;

    this.imagePath?.setValue(file);
    const reader = new FileReader();
    reader.onload = () => (this.imagePreview = reader.result as string);
    reader.readAsDataURL(file);
  }

  /** ----------------- FORM SUBMISSION ----------------- */
  onSubmit(): void {
    if (this.form.invalid || !this.id) return;

    this.isLoading = true;
    const payload: UpdateDeveloperRequest = { id: this.id, ...this.form.value };

    this.developerService.updateDeveloper(payload).subscribe({
      next: () => {
        this.message.success = 'Developer updated successfully!';
        this.isLoading = false;
        setTimeout(
          () => this.router.navigate([`/developers/${this.id}`]),
          1200
        );
      },
      error: (err) => {
        this.message.error =
          err?.error?.message || 'Failed to update developer.';
        this.isLoading = false;
      },
    });
  }

  /** ----------------- RESET FORM ----------------- */
  reset(): void {
    this.form.reset();
    this.imagePreview = null;
    this.message = { success: '', error: '' };
  }
}
