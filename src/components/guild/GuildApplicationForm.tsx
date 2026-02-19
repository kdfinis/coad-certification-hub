import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate } from 'react-router-dom';
import { guildApplicationSchema, type GuildApplicationFormData } from '@/lib/guild/schema';
import { addApplication } from '@/lib/guild/mock-data';
import { Button } from '@/components/ui/button';

const DEFAULT_PROJECTS: GuildApplicationFormData['projectLinks'] = [
  { url: '', title: '', description: '' },
  { url: '', title: '', description: '' },
];

export function GuildApplicationForm() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<GuildApplicationFormData>({
    resolver: zodResolver(guildApplicationSchema),
    defaultValues: { projectLinks: DEFAULT_PROJECTS, ethicsAgreed: false },
  });

  const projectLinks = watch('projectLinks');

  function onSubmit(data: GuildApplicationFormData) {
    const app = addApplication({
      userId: `user_${Date.now()}`,
      name: data.name,
      email: data.email,
      linkedinUrl: data.linkedinUrl,
      githubUrl: data.githubUrl,
      bio: data.bio,
      projectLinks: data.projectLinks,
      ethicsAgreed: data.ethicsAgreed,
      status: 'submitted',
    });
    navigate(`/registry/dashboard?applicationId=${app.id}`);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl">
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Full name</label>
        <input {...register('name')} className="w-full rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
        {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Email</label>
        <input type="email" {...register('email')} className="w-full rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
        {errors.email && <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">LinkedIn URL</label>
        <input {...register('linkedinUrl')} placeholder="https://linkedin.com/in/..." className="w-full rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
        {errors.linkedinUrl && <p className="text-sm text-red-600 mt-1">{errors.linkedinUrl.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">GitHub URL</label>
        <input {...register('githubUrl')} placeholder="https://github.com/..." className="w-full rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
        {errors.githubUrl && <p className="text-sm text-red-600 mt-1">{errors.githubUrl.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1">Short bio (min 50 chars)</label>
        <textarea {...register('bio')} rows={4} className="w-full rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
        {errors.bio && <p className="text-sm text-red-600 mt-1">{errors.bio.message}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">2–3 project links (URL, title, optional description)</label>
        {projectLinks.map((_, i) => (
          <div key={i} className="grid grid-cols-1 gap-2 mb-3 p-3 rounded-lg bg-muted/50">
            <input {...register(`projectLinks.${i}.url`)} placeholder="URL" className="rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
            <input {...register(`projectLinks.${i}.title`)} placeholder="Title" className="rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
            <input {...register(`projectLinks.${i}.description`)} placeholder="Description (optional)" className="rounded-lg border border-border px-4 py-2 text-foreground bg-background" />
          </div>
        ))}
        {errors.projectLinks && <p className="text-sm text-red-600 mt-1">{errors.projectLinks.message}</p>}
      </div>
      <div className="flex items-start gap-2">
        <input type="checkbox" {...register('ethicsAgreed')} className="mt-1" />
        <label className="text-sm text-foreground">
          I agree to the Guild ethics principles: responsible AI development, transparency, bias mitigation, and alignment with EU AI Act values.
        </label>
      </div>
      {errors.ethicsAgreed && <p className="text-sm text-red-600">{errors.ethicsAgreed.message}</p>}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting…' : 'Submit application'}
      </Button>
    </form>
  );
}
