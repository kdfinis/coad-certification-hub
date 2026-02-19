/** Guild: users, applications, directory. Use with Prisma when connected. */

export type ApplicationStatus = 'draft' | 'submitted' | 'under_review' | 'changes_requested' | 'approved' | 'rejected';

export interface GuildUser {
  id: string;
  email: string;
  name: string;
  linkedinUrl?: string;
  githubUrl?: string;
  bio?: string;
  expertiseTags: string[];
  safetyStatement?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectLink {
  url: string;
  title: string;
  description?: string;
}

export interface GuildApplication {
  id: string;
  userId: string;
  name: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  bio: string;
  projectLinks: ProjectLink[];
  ethicsAgreed: boolean;
  status: ApplicationStatus;
  adminNotes?: string;
  reviewedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DirectoryEntry {
  id: string;
  userId: string;
  applicationId: string;
  name: string;
  bioSnippet: string;
  expertiseTags: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  availableForQuotes: boolean;
  verifiedAt: string;
  /** URL-safe slug for profile page: /registry/experts/[slug] */
  slug?: string;
}
