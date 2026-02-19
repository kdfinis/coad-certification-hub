import { useState } from 'react';
import type { GuildApplication } from '@/lib/guild/types';
import { updateApplicationStatus, addToDirectory } from '@/lib/guild/mock-data';
import { Button } from '@/components/ui/button';

export function GuildAdminList({ applications }: { applications: GuildApplication[] }) {
  const [list, setList] = useState(applications);
  const [updating, setUpdating] = useState<string | null>(null);

  function updateStatus(id: string, status: GuildApplication['status'], notes?: string) {
    setUpdating(id);
    const app = updateApplicationStatus(id, status, notes);
    if (app && status === 'approved') {
      addToDirectory({
        userId: app.userId,
        applicationId: app.id,
        name: app.name,
        bioSnippet: app.bio.slice(0, 200),
        expertiseTags: [],
        linkedinUrl: app.linkedinUrl,
        githubUrl: app.githubUrl,
        availableForQuotes: true,
      });
    }
    if (app) setList((prev) => prev.filter((a) => a.id !== id));
    setUpdating(null);
  }

  if (list.length === 0) {
    return <p className="text-muted-foreground">No pending applications.</p>;
  }

  return (
    <ul className="space-y-4">
      {list.map((app) => (
        <li key={app.id} className="rounded-2xl border border-border bg-card p-6">
          <p className="font-medium text-foreground">{app.name}</p>
          <p className="text-sm text-muted-foreground">{app.email}</p>
          <p className="text-sm text-muted-foreground mt-2">{app.bio.slice(0, 120)}…</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => updateStatus(app.id, 'approved')} disabled={updating === app.id}>
              Approve
            </Button>
            <Button size="sm" variant="outline" onClick={() => updateStatus(app.id, 'rejected')} disabled={updating === app.id}>
              Reject
            </Button>
            <Button size="sm" variant="ghost" onClick={() => updateStatus(app.id, 'changes_requested', 'Please add more detail to your projects.')} disabled={updating === app.id}>
              Request changes
            </Button>
          </div>
        </li>
      ))}
    </ul>
  );
}
