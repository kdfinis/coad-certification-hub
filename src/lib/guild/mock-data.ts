import type { GuildApplication, DirectoryEntry } from './types';

const applications: GuildApplication[] = [];
const directory: DirectoryEntry[] = [];

export function getApplications(): GuildApplication[] {
  return [...applications];
}

export function getApplicationById(id: string): GuildApplication | undefined {
  return applications.find((a) => a.id === id);
}

export function addApplication(app: Omit<GuildApplication, 'id' | 'createdAt' | 'updatedAt'>): GuildApplication {
  const now = new Date().toISOString();
  const newApp: GuildApplication = {
    ...app,
    id: `app_${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  applications.push(newApp);
  return newApp;
}

export function updateApplicationStatus(
  id: string,
  status: GuildApplication['status'],
  adminNotes?: string
): GuildApplication | undefined {
  const app = applications.find((a) => a.id === id);
  if (!app) return undefined;
  app.status = status;
  app.adminNotes = adminNotes ?? app.adminNotes;
  app.reviewedAt = new Date().toISOString();
  app.updatedAt = new Date().toISOString();
  return app;
}

export function getDirectory(): DirectoryEntry[] {
  return [...directory];
}

function slugFromName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
}

export function addToDirectory(entry: Omit<DirectoryEntry, 'id' | 'verifiedAt'>): DirectoryEntry {
  const newEntry: DirectoryEntry = {
    ...entry,
    id: `dir_${Date.now()}`,
    verifiedAt: new Date().toISOString(),
    slug: entry.slug ?? slugFromName(entry.name),
  };
  directory.push(newEntry);
  return newEntry;
}
