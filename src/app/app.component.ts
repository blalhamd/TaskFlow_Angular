import { Component } from '@angular/core';
import { AuthService } from './shared/services/auth.service';
import { SignalrService } from './shared/services/signalr.service';
import { AppConstants } from './shared/constants/app-constants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  constructor(private signalR: SignalrService, private auth: AuthService) {}

  async ngOnInit() {
    const token = this.auth.getItem(AppConstants.TOKEN);
    if (token && !this.auth.isTokenExpired(token)) {
      await this.signalR.start();
    }
  }
}
