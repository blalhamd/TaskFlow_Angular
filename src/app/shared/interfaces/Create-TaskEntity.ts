export interface CreateTaskEntity {
  startAt: string; // ISO date string (DateTimeOffset in .NET)
  endAt: string;
  content?: string;
  document?: File;
  assignedToDeveloperId: string; // Guid → string in TypeScript
}
