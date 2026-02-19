import { useParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Helmet } from 'react-helmet-async';
import { getExpertBySlug } from '@/lib/guild/experts-data';
import { ShieldNodeIcon, AwardNodeIcon } from '@/components/ui/custom-icons';
import { Button } from '@/components/ui/button';
import NotFound from './NotFound';

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

export default function RegistryExpertProfile() {
  const { slug } = useParams<{ slug: string }>();
  const expert = slug ? getExpertBySlug(slug) : null;

  if (!expert) return <NotFound />;

  const canonicalUrl = `https://coad.ai/registry/experts/${expert.slug}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: expert.fullName,
    jobTitle: expert.title,
    description: expert.tagline,
    ...(expert.location && { address: { '@type': 'PostalAddress', addressLocality: expert.location } }),
    sameAs: [
      expert.contact.linkedin,
      expert.contact.github,
      expert.contact.x,
    ].filter(Boolean),
    knowsAbout: expert.expertiseTags,
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      name: 'Verified AI Expert – coad.ai',
      dateCreated: expert.verifiedAt,
      recognizedBy: { '@type': 'Organization', name: 'coad.ai' },
    },
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{expert.fullName} – Verified AI Expert | coad.ai Registry</title>
        <meta name="description" content={`${expert.tagline} Human-verified responsible AI professional.`} />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content={`${expert.fullName} – Verified AI Expert | coad.ai`} />
        <meta property="og:description" content={expert.tagline} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="profile" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad max-w-4xl mx-auto px-4">
          {/* Hero */}
          <header className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <div className="rounded-2xl border-2 border-primary/20 bg-muted/30 p-6 inline-flex items-center justify-center">
                <ShieldNodeIcon className="w-16 h-16 text-primary" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">{expert.fullName} – Verified AI Expert</h1>
            <p className="mt-4 text-xl text-muted-foreground">{expert.title}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Verified by coad.ai since {formatDate(expert.verifiedAt)}
              {expert.location && ` • ${expert.location}`}
            </p>
          </header>

          {/* Tagline */}
          <p className="text-xl md:text-2xl font-medium text-center text-foreground/90 mb-10 italic max-w-2xl mx-auto">
            {expert.tagline}
          </p>

          {/* About */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Who is {expert.fullName}?</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="whitespace-pre-line">{expert.bio}</p>
            </div>
          </section>

          {/* Expertise */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {expert.expertiseTags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </section>

          {/* Verification Proof */}
          <section className="bg-muted/50 border border-border rounded-xl p-6 mb-12">
            <h2 className="text-xl font-bold text-foreground mb-3">Verification Details</h2>
            <p className="text-muted-foreground mb-2">Human-audited and verified by the coad.ai team.</p>
            <p className="text-sm text-muted-foreground">Initial verification: {formatDate(expert.verifiedAt)}</p>
            {expert.reVerifiedAt && (
              <p className="text-sm text-muted-foreground">Re-verified: {formatDate(expert.reVerifiedAt)}</p>
            )}
            <Link to={`/registry/verify/${expert.slug}`} className="text-primary hover:underline text-sm font-medium mt-3 inline-block">
              View official verification record
            </Link>
          </section>

          {/* Featured Projects */}
          {expert.featuredProjects.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">What AI projects has {expert.fullName} built?</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {expert.featuredProjects.map((project) => (
                  <div key={project.title} className="border border-border rounded-xl p-6 bg-card">
                    <h3 className="font-semibold text-foreground">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{project.description}</p>
                    {project.impact && (
                      <p className="text-xs text-primary font-medium mt-2">{project.impact}</p>
                    )}
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-sm text-primary hover:underline mt-2 inline-block">
                        View on GitHub →
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Publications */}
          {expert.publications && expert.publications.length > 0 && (
            <section className="mb-12">
              <h2 className="text-2xl font-bold text-foreground mb-4">Publications & Talks</h2>
              <ul className="space-y-2">
                {expert.publications.map((pub) => (
                  <li key={pub.title}>
                    <a href={pub.link} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                      {pub.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Contact / Reach Me */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-4">Reach out</h2>
            <p className="text-muted-foreground mb-4">Available for media quotes & consulting.</p>
            <div className="flex flex-wrap gap-4">
              {expert.contact.calendly && (
                <a href={expert.contact.calendly} target="_blank" rel="noopener noreferrer">
                  <Button variant="hero">Book 15-min expert call</Button>
                </a>
              )}
              {expert.contact.email && (
                <a href={`mailto:${expert.contact.email}`} className="text-primary hover:underline">
                  {expert.contact.email}
                </a>
              )}
              {expert.contact.linkedin && (
                <a href={expert.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                  LinkedIn
                </a>
              )}
              {expert.contact.github && (
                <a href={expert.contact.github} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                  GitHub
                </a>
              )}
              {expert.contact.x && (
                <a href={expert.contact.x} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                  X
                </a>
              )}
            </div>
          </section>

          {/* Footer attribution */}
          <footer className="mt-16 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            <AwardNodeIcon className="w-5 h-5 text-primary inline-block mb-2" />
            <p>Verified Member of the coad.ai Verified AI Experts Registry</p>
            <Link to="/registry" className="text-primary hover:underline mt-2 inline-block">
              Back to Registry
            </Link>
          </footer>
        </div>
      </main>
      <Footer />
    </div>
  );
}
