import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.development';
import {
  HubConnection,
  HubConnectionBuilder,
  LogLevel,
} from '@microsoft/signalr';
import { DeveloperViewModel } from '../interfaces/developer-view.model';
import { BehaviorSubject } from 'rxjs';
import { AuthService } from './auth.service';
import { AppConstants } from '../constants/app-constants';
import { TaskEntityViewModel } from '../interfaces/TaskEntity-View-Model';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class SignalrService {
  private readonly developerHub: string = `${environment.baseDomain}/developerHub`;
  private readonly taskHub: string = `${environment.baseDomain}/taskHub`;
  private hubConnection?: HubConnection;
  // expose as observable so components can react
  private _createdDeveloper$ = new BehaviorSubject<DeveloperViewModel | null>(
    null
  );
  createdDeveloper$ = this._createdDeveloper$.asObservable();
  // assign new task
  private _assigntask$ = new BehaviorSubject<TaskEntityViewModel | null>(null);
  assigntask$ = this._assigntask$.asObservable();

  constructor(private auth: AuthService, private toastr: ToastrService) {}

  // Start the connection (call once at app startup or when user logs in)
  async start(): Promise<void> {
    if (this.hubConnection) return;

    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.developerHub, {
        accessTokenFactory: () => this.auth.getItem(AppConstants.TOKEN) ?? '',
        // withCredentials: true // use if your refresh token is cookie-based
      })
      .withAutomaticReconnect() // default retry policy
      .configureLogging(LogLevel.Information)
      .build();

    this.hubConnection = new HubConnectionBuilder()
      .withUrl(this.taskHub, {
        accessTokenFactory: () => this.auth.getItem(AppConstants.TOKEN) ?? '',
        // withCredentials: true // use if your refresh token is cookie-based
      })
      .withAutomaticReconnect() // default retry policy
      .configureLogging(LogLevel.Information)
      .build();

    // Register handlers before starting so you don't miss events
    this.registerHandlers();

    try {
      await this.hubConnection.start();
      console.info('SignalR connected');
    } catch (err) {
      console.error('SignalR failed to start:', err);
      // Optionally: try again after a delay
    }
  }

  // Stop connection (call on logout)
  async stop(): Promise<void> {
    if (!this.hubConnection) return;
    await this.hubConnection.stop();
    this.hubConnection = undefined;
  }

  private registerHandlers(): void {
    if (!this.hubConnection) return;

    // Listen to the server event
    this.hubConnection.on('createdeveloper', (payload: DeveloperViewModel) => {
      console.log(`Payload: ${payload}`);
      // push into BehaviorSubject for any subscribers
      this._createdDeveloper$.next(payload);
    });

    this.hubConnection.on('assigntask', (payload: TaskEntityViewModel) => {
      // push into BehaviorSubject for any subscribers
      this._assigntask$.next(payload);
    });

    this.hubConnection.on('notifycomment', (data) => {
      // push into BehaviorSubject for any subscribers
      this.toastr.info(
        `${data.from} commented on your task: "${data.taskTitle}"`,
        'New Comment'
      );
    });

    // optional: debug handlers
    this.hubConnection.onclose((error) => {
      console.warn('SignalR connection closed', error);
    });

    this.hubConnection.onreconnecting((error) => {
      console.warn('SignalR reconnecting', error);
    });

    this.hubConnection.onreconnected((connectionId) => {
      console.info('SignalR reconnected', connectionId);
    });
  }
}
