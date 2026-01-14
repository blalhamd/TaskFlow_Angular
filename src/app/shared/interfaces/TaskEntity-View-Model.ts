export interface TaskEntityViewModel {
  id: string;
  startAt: string; // ISO date string (from DateTimeOffset)
  endAt: string; // ISO date string (from DateTimeOffset)
  content: string;
  isFinished: boolean;
  progress: TaskProgress; // enum as string from backend
  assignedToDeveloperId: string;
  duration: string; // TimeSpan usually comes as string from backend, e.g. "01:30:00"
  document?: string;
}

export enum TaskProgress {
  Started = 'Started',
  NotStarted = 'NotStarted',
  InProgress = 'InProgress',
  Blocked = 'Blocked',
  Completed = 'Completed',
}
