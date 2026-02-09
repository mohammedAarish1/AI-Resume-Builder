import { z } from 'zod';

export const personalInfoSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Invalid email address'),
  phone: z.string().min(10, 'Invalid phone number'),
  location: z.string().min(2, 'Location is required'),
  linkedin: z.string().url('Invalid LinkedIn URL').optional().or(z.literal('')),
  portfolio: z.string().url('Invalid portfolio URL').optional().or(z.literal('')),
  summary: z.string().min(50, 'Summary must be at least 50 characters').max(500, 'Summary must be less than 500 characters'),
});

export const experienceSchema = z.object({
  // id: z.string(),
  company: z.string().min(2, 'Company name is required'),
  position: z.string().min(2, 'Position is required'),
  location: z.string().min(2, 'Location is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string(),
  current: z.boolean(),
  // description: z.string().min(50, 'Description must be at least 50 characters'),
});

export const educationSchema = z.object({
  // id: z.string(),
  institution: z.string().min(2, 'Institution is required'),
  degree: z.string().min(2, 'Degree is required'),
  field: z.string().min(2, 'Field of study is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  gpa: z.string().optional(),
});

// export const skillsSchema = z.object({
//    technical: z.array(z.object({ value: z.string().min(1) })).min(1, 'Add at least one technical skill'),
//   soft: z.array(z.object({ value: z.string().optional() })).optional(),
//   // technical: z.array(z.string()).min(1, 'Add at least one technical skill'),
//   // soft: z.array(z.string()).optional(),
// });

export const skillsSchema = z.object({
  technical: z.array(z.object({ value: z.string().min(1) })).min(1, 'Add at least one technical skill'),
  soft: z.array(z.object({ value: z.string().optional() })).optional(),
});

export const projectSchema = z.object({
  id: z.string(),
  name: z.string().min(2, 'Project name is required'),
  description: z.string().min(30, 'Description must be at least 30 characters'),
  technologies: z.string().min(2, 'Technologies are required'),
  link: z.string().url('Invalid URL').optional().or(z.literal('')),
});


export const additionalInfoSchema = z.object({
  certifications: z.array(z.object({
    id: z.string(),
    name: z.string().optional(),
    issuer: z.string().optional(),
    date: z.string().optional(),
    credentialId: z.string().optional(),
  })).optional(),
  awards: z.array(z.object({
    id: z.string(),
    title: z.string().optional(),
    issuer: z.string().optional(),
    date: z.string().optional(),
    description: z.string().optional(),
  })).optional(),
  languages: z.array(z.object({
    id: z.string(),
    name: z.string().optional(),
    proficiency: z.string().optional(),
  })).optional(),
  hobbies: z.array(z.object({
    id: z.string(),
    value: z.string().optional(),
  })).optional(),
  references: z.array(z.object({
    id: z.string(),
    name: z.string().optional(),
    position: z.string().optional(),
    company: z.string().optional(),
    email: z.string().optional(),
    phone: z.string().optional(),
  })).optional(),
});

// Update fullResumeSchema
// const fullResumeSchema = z.object({
//   personalInfo: personalInfoSchema,
//   experience: z.array(experienceSchema).min(1),
//   education: z.array(educationSchema).min(1),
//   skills: skillsSchema,
//   projects: z.array(projectSchema).optional(),
//   additionalInfo: additionalInfoSchema.optional(), // Add this
// });



export const resumeSchema = z.object({
  personalInfo: personalInfoSchema,
  experience: z.array(experienceSchema).min(1, 'Add at least one experience'),
  education: z.array(educationSchema).min(1, 'Add at least one education'),
  skills: skillsSchema,
  projects: z.array(projectSchema).optional(),
  additionalInfo: additionalInfoSchema.optional(), // Add this
});





export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type ExperienceInput = z.infer<typeof experienceSchema>;
export type EducationInput = z.infer<typeof educationSchema>;
export type SkillsInput = z.infer<typeof skillsSchema>;
export type ProjectInput = z.infer<typeof projectSchema>;
export type AdditionalInfoInput = z.infer<typeof additionalInfoSchema>;
export type ResumeInput = z.infer<typeof resumeSchema>;
