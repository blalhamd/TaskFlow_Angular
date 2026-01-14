import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AccountService } from '../../../shared/services/account.service';
import { ChangePasswordRequest } from '../../../shared/interfaces/Change-Password-Request';
import { AuthService } from '../../../shared/services/auth.service';

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.component.html',
  styleUrl: './change-password.component.css',
})
export class ChangePasswordComponent implements OnInit {
  form!: FormGroup;
  isLoading: boolean = false;
  message = {
    success: '',
    error: '',
  };
  constructor(
    private authService: AuthService,
    private accountService: AccountService,
    private fb: FormBuilder,
    private router: Router
  ) {}

  get currentPassword() {
    return this.form.get('currentPassword');
  }

  get newPassword() {
    return this.form.get('newPassword');
  }

  ngOnInit(): void {
    this.buildForm();
  }

  buildForm(): void {
    this.form = this.fb.group({
      currentPassword: [null, Validators.required],
      newPassword: [null, [Validators.required, Validators.minLength(8)]],
    });
  }

  onSubmit(): void {
    this.resetMessages();

    if (this.form.invalid) {
      this.message.error = 'Please fill in all required fields correctly.';
      return;
    }

    this.isLoading = true;
    const payload: ChangePasswordRequest = { ...this.form.value };

    this.accountService.changePassword(payload).subscribe({
      next: () => {
        this.isLoading = false;
        this.message.success = 'Password changed successfully. Redirecting...';
        setTimeout(() => {
          this.authService.signOut();
          this.router.navigate(['/login']);
        }, 2000);
      },
      error: (err) => {
        this.isLoading = false;
        this.message.error =
          err?.message || 'An error occurred. Please try again.';
      },
    });
  }

  resetForm(): void {
    this.form.reset();
    this.resetMessages();
  }

  resetMessages() {
    this.message = {
      error: '',
      success: '',
    };
  }
}
