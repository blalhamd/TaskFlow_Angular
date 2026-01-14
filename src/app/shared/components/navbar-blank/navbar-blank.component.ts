import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { SignalrService } from '../../services/signalr.service';

@Component({
  selector: 'app-navbar-blank',
  templateUrl: './navbar-blank.component.html',
  styleUrl: './navbar-blank.component.css',
})
export class NavbarBlankComponent implements OnInit {
  fullName: string = '';
  constructor(
    private authService: AuthService,
    private signalR: SignalrService
  ) {}

  ngOnInit(): void {
    this.setFullName();
  }
  onSignOut() {
    this.authService.signOut();
    this.signalR.stop();
  }

  isAdmin(): boolean {
    return this.authService.hasRole(['Admin']);
  }

  isDeveloper(): boolean {
    return this.authService.hasRole(['Developer']);
  }

  setFullName() {
    this.authService.fullName$.subscribe({
      next: (name) => (this.fullName = name),
    });
  }
}
