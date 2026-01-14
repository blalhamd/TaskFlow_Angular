import { JobLevel } from './developer-view.model';

export interface UpdateDeveloperRequest {
  id: string | null; // Guid will be string in TS
  fullName: string;
  age: number;
  imagePath: File | null;
  jobTitle: string;
  yearOfExperience: number;
  jobLevel: JobLevel;
}
