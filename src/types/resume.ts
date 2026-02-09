export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedin?: string;
  portfolio?: string;
  summary: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string; // remove this after checking its usage
   bulletPoints: string[]; // Primary field now
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa?: string;
}

export interface Skill {
  technical: string[];
  soft: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string;
  link?: string;
}


export interface AdditionalInfo {
  certifications?: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
    credentialId?: string;
  }>;
  awards?: Array<{
    id: string;
    title: string;
    issuer: string;
    date: string;
    description?: string;
  }>;
  languages?: Array<{
    id: string;
    name: string;
    proficiency: string;
  }>;
  hobbies?: Array<{
    id: string;
    value: string;
  }>;
  references?: Array<{
    id: string;
    name: string;
    position: string;
    company: string;
    email: string;
    phone: string;
  }>;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  experience: Experience[];
  education: Education[];
  skills: Skill;
  projects: Project[];
  additionalInfo?: AdditionalInfo; // Add this
  fontSettings?: {
    baseFontSize: number; // in pixels, e.g., 14, 16, 18
    headingScale?: number; // multiplier for headings, e.g., 1.5
    fontFamily: string;
  };
}

// export interface ResumeData {
//   personalInfo: PersonalInfo;
//   experience: Experience[];
//   education: Education[];
//   skills: Skill;
//   projects: Project[];
//   additionalInfo?: AdditionalInfo; // Add this

// }