export interface UpdateTaskEntity {
  id: string;
  startAt: string; // ISO date string (DateTimeOffset in .NET)
  endAt: string;
  content?: string;
  document?: File;
  progress: string;
  assignedToDeveloperId: string; // Guid → string in TypeScript
}
