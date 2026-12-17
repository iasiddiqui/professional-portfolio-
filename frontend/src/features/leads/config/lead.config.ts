import type { LeadSource, LeadStatus } from '@/features/leads/types/lead.types';

export const LEAD_STATUS_LABELS: Record<LeadStatus, string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  IN_PROGRESS: 'In Progress',
  CLOSED: 'Closed',
};

export const LEAD_STATUS_OPTIONS = Object.entries(LEAD_STATUS_LABELS).map(
  ([value, label]) => ({ value: value as LeadStatus, label })
);

export const LEAD_STATUS_COLORS: Record<LeadStatus, string> = {
  NEW: 'border border-accent/35 bg-accent/15 text-accent',
  CONTACTED: 'border border-border bg-secondary text-foreground',
  IN_PROGRESS: 'border border-foreground/25 bg-foreground/10 text-foreground',
  CLOSED: 'border border-border bg-muted text-muted-foreground',
};

export const LEAD_SOURCE_LABELS: Record<LeadSource, string> = {
  CONTACT: 'Contact',
  HIRE_ME: 'Hire Me',
  CONSULTATION: 'Consultation',
};

export const LEAD_SOURCE_OPTIONS = Object.entries(LEAD_SOURCE_LABELS).map(
  ([value, label]) => ({ value: value as LeadSource, label })
);

export const LEAD_SOURCE_COLORS: Record<LeadSource, string> = {
  CONTACT: 'border border-border bg-muted text-muted-foreground',
  HIRE_ME: 'border border-accent/35 bg-accent/10 text-accent',
  CONSULTATION: 'border border-border bg-secondary text-foreground',
};

export const LEAD_MODULE_CONFIG = {
  id: 'leads',
  title: 'Leads',
  description: 'Review and manage inbound contact, hire, and consultation requests.',
  defaultPageSize: 10,
} as const;

export const PROJECT_TYPE_OPTIONS = [
  { value: 'ALL', label: 'All types' },
  { value: 'Web Application', label: 'Web Application' },
  { value: 'Mobile App', label: 'Mobile App' },
  { value: 'SaaS Platform', label: 'SaaS Platform' },
  { value: 'E-commerce', label: 'E-commerce' },
  { value: 'Consulting', label: 'Consulting' },
  { value: 'Other', label: 'Other' },
] as const;

export const LEAD_PIPELINE_STATUSES: LeadStatus[] = [
  'NEW',
  'CONTACTED',
  'IN_PROGRESS',
  'CLOSED',
];
