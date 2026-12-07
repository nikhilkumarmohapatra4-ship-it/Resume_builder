import crypto from 'node:crypto';

export const DEFAULT_SECTION_ORDER = [
  'summary',
  'experience',
  'projects',
  'education',
  'skills',
  'certifications',
];

export function createSampleResume(overrides = {}) {
  const now = new Date().toISOString();
  return {
    id: overrides.id || crypto.randomUUID(),
    title: overrides.title || 'Full-Stack Developer Resume',
    createdAt: overrides.createdAt || now,
    updatedAt: overrides.updatedAt || now,
    personalInfo: {
      fullName: 'Aarav Sharma',
      jobTitle: 'Full-Stack Software Engineer',
      email: 'aarav.sharma@example.com',
      phone: '+1 (555) 234-8910',
      location: 'San Francisco, CA',
      website: 'https://aaravsharma.dev',
      linkedin: 'linkedin.com/in/aaravsharma',
      github: 'github.com/aaravsharma',
    },
    summary:
      'Full-stack software engineer with 3+ years of experience building responsive React applications and scalable Node.js REST APIs. Passionate about clean UI architecture, real-time user experiences, and accessible component design.',
    experience: [
      {
        id: crypto.randomUUID(),
        role: 'Software Engineer',
        company: 'CloudPulse Technologies',
        location: 'San Francisco, CA',
        startDate: 'Sep 2024',
        endDate: 'Present',
        current: true,
        bullets: [
          'Architected a modular React & TypeScript design system using Radix UI primitives, reducing UI development cycle time by 35%.',
          'Built high-throughput Node.js microservices handling 50K+ daily API requests with sub-40ms median latency.',
          'Implemented real-time document preview and server-side PDF rendering pipelines with automated integration tests.',
        ],
      },
      {
        id: crypto.randomUUID(),
        role: 'Frontend Developer Intern',
        company: 'PixelCraft Studio',
        location: 'Remote',
        startDate: 'May 2023',
        endDate: 'Aug 2024',
        current: false,
        bullets: [
          'Developed interactive dashboard views with Tailwind CSS and accessible form validation for 15K+ active users.',
          'Collaborated with backend engineers to optimize REST payload sizes and eliminate redundant network requests.',
        ],
      },
    ],
    projects: [
      {
        id: crypto.randomUUID(),
        name: 'Resume Builder Web Application',
        role: 'Creator & Full-Stack Lead',
        techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'PDFKit', 'Tailwind CSS'],
        startDate: 'Jun 2025',
        endDate: 'Aug 2025',
        url: 'https://github.com/aaravsharma/resume-builder',
        bullets: [
          'Developed a full-stack Resume Builder application using React and Node.js for dynamic resume creation.',
          'Integrated pre-built UI components to design a responsive and user-friendly interface.',
          'Implemented real-time form handling and live preview of resume content across multiple templates.',
          'Enabled server-side PDF download functionality and ensured smooth frontend-backend integration.',
        ],
      },
    ],
    education: [
      {
        id: crypto.randomUUID(),
        degree: 'B.S. in Computer Science',
        institution: 'University of California, Davis',
        location: 'Davis, CA',
        graduationDate: 'May 2024',
        gpa: '3.85 / 4.0',
        highlights: 'Coursework: Distributed Systems, Web Architecture, Database Systems, Human-Computer Interaction',
      },
    ],
    skills: [
      {
        id: crypto.randomUUID(),
        category: 'Frontend',
        items: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Radix UI', 'HTML5 / CSS3'],
      },
      {
        id: crypto.randomUUID(),
        category: 'Backend & Data',
        items: ['Node.js', 'Express', 'REST APIs', 'PostgreSQL', 'MongoDB', 'PDFKit'],
      },
      {
        id: crypto.randomUUID(),
        category: 'Tools & Testing',
        items: ['Git', 'Vite', 'Docker', 'Vitest', 'CI/CD', 'Figma'],
      },
    ],
    certifications: [
      {
        id: crypto.randomUUID(),
        name: 'AWS Certified Developer – Associate',
        issuer: 'Amazon Web Services',
        date: 'Jan 2025',
        url: '',
      },
    ],
    settings: {
      template: 'modern',
      accentColor: '#2563eb',
      fontFamily: 'sans',
      fontSize: 'medium',
      sectionOrder: [...DEFAULT_SECTION_ORDER],
      hiddenSections: [],
    },
    ...overrides,
  };
}

export function createBlankResume(title = 'Untitled Resume') {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    title,
    createdAt: now,
    updatedAt: now,
    personalInfo: {
      fullName: '',
      jobTitle: '',
      email: '',
      phone: '',
      location: '',
      website: '',
      linkedin: '',
      github: '',
    },
    summary: '',
    experience: [],
    projects: [],
    education: [],
    skills: [],
    certifications: [],
    settings: {
      template: 'modern',
      accentColor: '#2563eb',
      fontFamily: 'sans',
      fontSize: 'medium',
      sectionOrder: [...DEFAULT_SECTION_ORDER],
      hiddenSections: [],
    },
  };
}
