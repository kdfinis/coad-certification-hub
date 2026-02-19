import type { VerifiedExpert } from './verified-expert-types';
import { getDirectory } from './mock-data';

/** Static full profiles (replace with DB fetch later). */
const STATIC_EXPERTS: Record<string, VerifiedExpert> = {
  'john-dent': {
    slug: 'john-dent',
    fullName: 'John Dent',
    title: 'Senior Agentic AI Engineer & Responsible AI Specialist',
    location: 'Luxembourg (Kirchberg)',
    verifiedAt: '2026-02-12',
    tagline: 'Building safe, production-grade AI agents that respect the EU AI Act.',
    bio: 'John designs autonomous AI systems for fintech and public-sector clients across Europe. He specialises in multi-agent orchestration, RAG safety layers, and bias-mitigation frameworks. Lead AI Engineer at LuxFinTech (2024–present), where he has deployed 12 production agent systems handling €2.3B in transactions. Open-source maintainer of safety-rag-guard (3.2k stars). Speaker at Luxembourg AI Summit 2025 on "Practical Alignment in Production". Contributor to four EU AI Act compliance toolkits on public GitHub. Co-author of "Evaluating Hallucination in Agentic Systems" (arXiv 2025).',
    expertiseTags: ['Agentic Systems', 'RAG Safety', 'EU AI Act', 'Multi-Agent Orchestration', 'Bias Mitigation', 'Fintech AI'],
    featuredProjects: [
      { title: 'safety-rag-guard', description: 'Open-source RAG safety layer for production systems.', link: 'https://github.com', impact: '3.2k stars' },
      { title: 'LuxFinTech Agent Suite', description: 'Production agent systems for transaction handling.', impact: '€2.3B in transactions' },
      { title: 'EU AI Act Compliance Toolkit', description: 'Public GitHub contributions to compliance tooling.', link: 'https://github.com' },
    ],
    publications: [
      { title: 'Evaluating Hallucination in Agentic Systems', link: 'https://arxiv.org' },
    ],
    contact: {
      email: 'john@dent.ai',
      calendly: 'https://calendly.com',
      linkedin: 'https://linkedin.com/in/johndent',
      github: 'https://github.com/johndent',
      x: 'https://x.com/johndent',
    },
  },
  'alex-chen': {
    slug: 'alex-chen',
    fullName: 'Alex Chen',
    title: 'Senior ML Engineer',
    location: 'Berlin',
    verifiedAt: '2026-01-15',
    tagline: 'Retrieval-augmented systems and EU AI Act alignment.',
    bio: 'Senior ML engineer focused on retrieval-augmented systems and EU AI Act alignment. Experience in production RAG pipelines and safety evaluations.',
    expertiseTags: ['RAG', 'LLM safety', 'EU AI Act'],
    featuredProjects: [
      { title: 'RAG Production Pipeline', description: 'Enterprise RAG with safety guardrails.', link: 'https://github.com' },
    ],
    contact: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
  },
  'maria-santos': {
    slug: 'maria-santos',
    fullName: 'Maria Santos',
    title: 'Responsible AI Lead',
    location: 'Madrid',
    verifiedAt: '2026-02-01',
    tagline: 'Responsible AI initiatives in financial services.',
    bio: 'Leads responsible AI initiatives in financial services; certified AIO track graduate. Focus on bias mitigation and audit frameworks.',
    expertiseTags: ['Bias mitigation', 'Audit', 'Financial services'],
    featuredProjects: [],
    contact: { linkedin: 'https://linkedin.com', email: 'maria@example.com' },
  },
  'james-okonkwo': {
    slug: 'james-okonkwo',
    fullName: 'James Okonkwo',
    title: 'AI Systems Architect',
    location: 'London',
    verifiedAt: '2026-01-20',
    tagline: 'Human oversight and documentation in production AI.',
    bio: 'AI systems architect; helps teams implement human oversight and documentation. Strong focus on EU AI Act compliance and agentic systems.',
    expertiseTags: ['Agents', 'Compliance', 'Human oversight'],
    featuredProjects: [],
    contact: { linkedin: 'https://linkedin.com', github: 'https://github.com' },
  },
  'sofia-lindqvist': {
    slug: 'sofia-lindqvist',
    fullName: 'Sofia Lindqvist',
    title: 'AI Policy & Communications',
    location: 'Stockholm',
    verifiedAt: '2026-02-10',
    tagline: 'AI policy and media-ready expert on responsible deployment.',
    bio: 'AI policy and communications; available for media quotes on responsible deployment. Background in policy and technical AI.',
    expertiseTags: ['Media', 'Policy', 'Responsible deployment'],
    featuredProjects: [],
    contact: { linkedin: 'https://linkedin.com', email: 'sofia@example.com' },
  },
};

function slugFromName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

/**
 * Returns full profile for a slug. Checks static experts first, then builds minimal profile from directory entry.
 * In production: replace with DB fetch (e.g. Supabase by slug).
 */
export function getExpertBySlug(slug: string): VerifiedExpert | null {
  const staticExpert = STATIC_EXPERTS[slug];
  if (staticExpert) return staticExpert;

  const directory = getDirectory();
  const entry = directory.find((e) => e.slug === slug || slugFromName(e.name) === slug);
  if (!entry) return null;

  return {
    slug: entry.slug ?? slugFromName(entry.name),
    fullName: entry.name,
    title: 'Verified AI Expert',
    verifiedAt: entry.verifiedAt,
    tagline: entry.bioSnippet.slice(0, 120) + (entry.bioSnippet.length > 120 ? '…' : ''),
    bio: entry.bioSnippet,
    expertiseTags: entry.expertiseTags,
    featuredProjects: [],
    contact: {
      email: undefined,
      linkedin: entry.linkedinUrl,
      github: entry.githubUrl,
    },
  };
}

/** All slugs that have a full or minimal profile (for directory links). */
export function getAllExpertSlugs(): string[] {
  const fromStatic = Object.keys(STATIC_EXPERTS);
  const fromDir = getDirectory()
    .filter((e) => e.slug)
    .map((e) => e.slug!);
  return [...new Set([...fromStatic, ...fromDir])];
}
