/**
 * Contract for every verified expert profile page.
 * One template renders all members; data from DB or getExpertBySlug(slug).
 */

export interface VerifiedExpert {
  slug: string;
  fullName: string;
  title: string;
  location?: string;
  verifiedAt: string;
  reVerifiedAt?: string;
  tagline: string;
  bio: string;
  expertiseTags: string[];
  featuredProjects: Array<{
    title: string;
    description: string;
    link?: string;
    impact?: string;
  }>;
  publications?: Array<{ title: string; link: string }>;
  contact: {
    email?: string;
    calendly?: string;
    linkedin?: string;
    github?: string;
    x?: string;
  };
  /** URL to verified badge image (or path) */
  badgeUrl?: string;
}
