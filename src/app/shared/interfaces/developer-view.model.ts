export interface DeveloperViewModel {
  id: string; // Guid → string in TypeScript.
  fullName: string;
  age: number;
  imagePath?: string;
  jobTitle: string;
  yearOfExperience: number;
  jobLevel: JobLevel;
  userId: string;
}

/**
 * JobLevel — matches backend enum values returned as strings.
 */

export enum JobLevel {
  Junior = 'Junior',
  MidLevel = 'MidLevel',
  Senior = 'Senior',
  Lead = 'Lead',
}
