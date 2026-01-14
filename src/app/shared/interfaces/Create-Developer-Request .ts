import { JobLevel } from './developer-view.model';

export interface CreateDeveloperRequest {
  email: string;
  password: string;
  fullName: string;
  age: number;
  imagePath?: File | null; // IFormFile --> File in Angular
  jobTitle: string;
  yearOfExperience: number;
  jobLevel: JobLevel; // enum as string from backend
}
