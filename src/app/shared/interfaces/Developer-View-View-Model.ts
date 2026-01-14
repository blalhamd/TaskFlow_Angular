import { TaskEntityViewModel } from './TaskEntity-View-Model';
import { JobLevel } from './developer-view.model';

export interface DeveloperViewViewModel {
  id: string; // Guid → string in TypeScript.
  fullName: string;
  age: number;
  imagePath?: string;
  jobTitle: string;
  yearOfExperience: number;
  jobLevel: JobLevel;
  userId: string;
  assignedTasks: TaskEntityViewModel[];
}
