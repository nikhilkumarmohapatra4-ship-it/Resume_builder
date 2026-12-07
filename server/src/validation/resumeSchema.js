import { z } from 'zod';
import { DEFAULT_SECTION_ORDER } from '../data/defaultResume.js';

const personalInfoSchema = z.object({
  fullName: z.string().max(150).default(''),
  jobTitle: z.string().max(150).default(''),
  email: z.string().max(150).default(''),
  phone: z.string().max(60).default(''),
  location: z.string().max(150).default(''),
  website: z.string().max(250).default(''),
  linkedin: z.string().max(250).default(''),
  github: z.string().max(250).default(''),
});

const experienceItemSchema = z.object({
  id: z.string().min(1),
  role: z.string().max(150).default(''),
  company: z.string().max(150).default(''),
  location: z.string().max(150).default(''),
  startDate: z.string().max(60).default(''),
  endDate: z.string().max(60).default(''),
  current: z.boolean().default(false),
  bullets: z.array(z.string().max(600)).default([]),
});

const projectItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(150).default(''),
  role: z.string().max(150).default(''),
  techStack: z.array(z.string().max(60)).default([]),
  startDate: z.string().max(60).default(''),
  endDate: z.string().max(60).default(''),
  url: z.string().max(300).default(''),
  bullets: z.array(z.string().max(600)).default([]),
});

const educationItemSchema = z.object({
  id: z.string().min(1),
  degree: z.string().max(180).default(''),
  institution: z.string().max(180).default(''),
  location: z.string().max(150).default(''),
  graduationDate: z.string().max(60).default(''),
  gpa: z.string().max(40).default(''),
  highlights: z.string().max(600).default(''),
});

const skillGroupSchema = z.object({
  id: z.string().min(1),
  category: z.string().max(100).default(''),
  items: z.array(z.string().max(80)).default([]),
});

const certificationItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().max(180).default(''),
  issuer: z.string().max(180).default(''),
  date: z.string().max(60).default(''),
  url: z.string().max(300).default(''),
});

const settingsSchema = z.object({
  template: z.enum(['modern', 'classic', 'minimal']).default('modern'),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/)
    .default('#2563eb'),
  fontFamily: z.enum(['sans', 'serif', 'mono']).default('sans'),
  fontSize: z.enum(['small', 'medium', 'large']).default('medium'),
  sectionOrder: z.array(z.string()).default([...DEFAULT_SECTION_ORDER]),
  hiddenSections: z.array(z.string()).default([]),
});

export const resumePayloadSchema = z.object({
  id: z.string().optional(),
  title: z.string().min(1).max(160).default('Untitled Resume'),
  personalInfo: personalInfoSchema.default({}),
  summary: z.string().max(2500).default(''),
  experience: z.array(experienceItemSchema).default([]),
  projects: z.array(projectItemSchema).default([]),
  education: z.array(educationItemSchema).default([]),
  skills: z.array(skillGroupSchema).default([]),
  certifications: z.array(certificationItemSchema).default([]),
  settings: settingsSchema.default({}),
});

export const createResumeRequestSchema = z.object({
  mode: z.enum(['sample', 'blank', 'import']).optional().default('sample'),
  title: z.string().min(1).max(160).optional(),
  resume: resumePayloadSchema.partial().optional(),
});
