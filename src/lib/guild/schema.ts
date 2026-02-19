import { z } from 'zod';

const projectLinkSchema = z.object({
  url: z.string().url('Valid URL required'),
  title: z.string().min(1, 'Title required'),
  description: z.string().optional(),
});

export const guildApplicationSchema = z.object({
  name: z.string().min(2, 'Name required'),
  email: z.string().email('Valid email required'),
  linkedinUrl: z.string().url('Valid LinkedIn URL required'),
  githubUrl: z.string().url('Valid GitHub URL required'),
  bio: z.string().min(50, 'Bio at least 50 characters').max(1000),
  projectLinks: z.array(projectLinkSchema).min(2, 'At least 2 project links').max(3),
  ethicsAgreed: z.literal(true, { errorMap: () => ({ message: 'You must agree to the ethics principles' }) }),
});

export type GuildApplicationFormData = z.infer<typeof guildApplicationSchema>;
