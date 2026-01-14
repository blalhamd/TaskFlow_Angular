import { DeveloperViewModel } from './../../../../shared/interfaces/developer-view.model';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { DeveloperService } from '../../../../shared/services/developer.service';
import { AuthService } from '../../../../shared/services/auth.service';
import { SignalrService } from '../../../../shared/services/signalr.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-developers',
  templateUrl: './developers.component.html',
  styleUrl: './developers.component.css',
})
export class DevelopersComponent implements OnInit, OnDestroy {
  private sub?: Subscription;
  pageNumber: number = 1;
  pageSize: number = 10;
  totalPages: number = 0;
  totalCount: number = 0;
  hasForward: boolean = false;
  hasPrevious: boolean = false;
  developers: DeveloperViewModel[] = [];
  searchValue: string = '';
  errorMsg: string = '';
  successMsg: string = '';
  isLoading: boolean = false;
  constructor(
    private developerService: DeveloperService,
    private authService: AuthService,
    private signalrService: SignalrService
  ) {}

  ngOnInit(): void {
    this.loadDevelopers();
    this.sub = this.signalrService.createdDeveloper$.subscribe((dev) => {
      console.log(`recived developer from subscribe ${dev}`);
      if (dev) {
        this.showNewDeveloper(dev);
      }
    });
  }

  loadDevelopers() {
    this.isLoading = true;
    this.developerService
      .getDevelopers(this.pageNumber, this.pageSize)
      .subscribe({
        next: (res) => {
          this.developers = res.items;
          this.pageNumber = res.pageNumber;
          this.pageSize = res.pageSize;
          this.totalPages = res.totalPages;
          this.totalCount = res.totalCount;
          this.hasForward = res.hasForward;
          this.hasPrevious = res.hasPrevious;
          this.developers = res.items;

          this.isLoading = false;
        },
        error: (err) => {
          console.log(err.message || 'Error occurs');
          this.errorMsg = err.message;
          this.isLoading = false;
        },
      });
  }

  trackDeveloper(_: number, item: DeveloperViewModel): string {
    return item.id;
  }

  nextPage() {
    if (this.hasForward) {
      this.pageNumber++;
      this.loadDevelopers();
    }
  }

  previousPage() {
    if (this.hasPrevious) {
      this.pageNumber--;
      this.loadDevelopers();
    }
  }

  // if backend supports search
  onSearchChange(value: string) {
    this.searchValue = value.trim();
    this.pageNumber = 1;
    // Optionally call API if backend supports search
  }

  // will make it by SignalR later
  OnDelete(developerId: string): void {
    if (!confirm('Are you sure you want to delete this developer?')) return;

    this.isLoading = true;
    this.errorMsg = '';
    this.successMsg = '';

    this.developerService.deleteDeveloper(developerId).subscribe({
      next: (res) => {
        this.isLoading = false;
        this.successMsg = 'Developer deleted successfully!';
        console.log('Delete response:', res);
        // Optionally refresh list or redirect
        this.loadDevelopers();
      },
      error: (err) => {
        this.isLoading = false;
        console.error('Delete failed:', err);
        this.errorMsg =
          err.message || 'Error occurred while deleting developer.';
      },
    });
  }

  isAdmin(): boolean {
    return this.authService.hasRole(['Admin']);
  }

  isDeveloper(): boolean {
    return this.authService.hasRole(['Developer']);
  }

  showNewDeveloper(developerVM: DeveloperViewModel) {
    const exists = this.developers.some((d) => d.id === developerVM.id);
    console.log(`developerVM: ${developerVM}`);
    if (exists) return;
    this.developers = [...this.developers, developerVM];
    console.log(`developers ${this.developers}`);
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
