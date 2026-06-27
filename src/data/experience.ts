export interface ExperienceEntry {
  role: string;
  company: string;
  employmentType: 'Full-time' | 'Internship';
  dateRange: string;
  description: string;
  projectsLabel: string;
  projects: string[];
  tech: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Software Engineer',
    company: 'Idimension MSC Sdn Bhd · Petaling Jaya, Selangor',
    employmentType: 'Full-time',
    dateRange: 'Mar 2025 – Present',
    description:
      'Building enterprise-grade ERP, ESG, and MES solutions for industrial clients. Working across the full stack to develop, maintain, and enhance production-level web systems.',
    projectsLabel: 'Current Projects',
    projects: [
      'ERP System — [placeholder, update later]',
      'ESG Platform — [placeholder, update later]',
      'MES Solution — [placeholder, update later]',
    ],
    tech: ['Angular', 'ASP.NET', 'TypeScript', 'SQL Server', 'DevUI'],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Idimension MSC Sdn Bhd · Petaling Jaya, Selangor',
    employmentType: 'Internship',
    dateRange: 'Aug 2024 – Jan 2025',
    description:
      'Developed and migrated enterprise web systems using Angular and ASP.NET. Contributed to multiple projects across different functional domains including inspection, HR, and transaction management.',
    projectsLabel: 'Projects',
    projects: [
      'Dynamic Inspection Form Management System',
      'Food Selling Transaction Management System',
      'Customer & Packaging Material Management System',
      'Fixed Inspection Management System',
      'Human Resource Management System',
    ],
    tech: ['Angular', 'ASP.NET', 'TypeScript', 'SSRS', 'RDLC', 'SQL Server', 'DevUI', 'Azure DevOps'],
  },
];
