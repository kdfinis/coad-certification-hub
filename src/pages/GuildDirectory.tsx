import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { getDirectory } from '@/lib/guild/mock-data';
import { AwardNodeIcon } from '@/components/ui/custom-icons';

const GuildDirectory = () => {
  const entries = getDirectory();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad">
          <Link to="/registry" className="text-sm text-primary hover:underline mb-6 inline-block">← Back to Registry</Link>
          <h1 className="text-2xl font-bold text-foreground mb-2">AI Press Directory</h1>
          <p className="text-muted-foreground mb-8">Trusted AI experts available for media and project inquiries. All listed members passed a human audit by coad.ai.</p>
          {entries.length === 0 ? (
            <div className="rounded-2xl border border-border bg-muted/30 p-8 text-center">
              <p className="text-muted-foreground mb-2">No verified experts listed yet. Check back after the first approvals.</p>
              <Link to="/registry" className="text-sm text-primary hover:underline">See sample profiles on the Registry page</Link>
            </div>
          ) : (
            <ul className="grid gap-6 md:grid-cols-2">
              {entries.map((e) => (
                  <li key={e.id} className="rounded-2xl border border-border bg-card p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <AwardNodeIcon className="w-5 h-5 text-primary" />
                      <span className="text-xs font-medium text-primary uppercase tracking-wide">Verified</span>
                    </div>
                    <p className="font-semibold text-foreground">
                      {e.slug ? (
                        <Link to={`/registry/experts/${e.slug}`} className="hover:text-primary">{e.name}</Link>
                      ) : (
                        e.name
                      )}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">{e.bioSnippet}</p>
                    {e.expertiseTags.length > 0 && <p className="text-xs text-muted-foreground mt-2">{e.expertiseTags.join(' · ')}</p>}
                    {e.availableForQuotes && <span className="inline-block mt-2 text-xs text-primary font-medium">Available for quotes</span>}
                    {e.slug && (
                      <Link to={`/registry/experts/${e.slug}`} className="text-sm text-primary hover:underline mt-3 inline-block">View full profile →</Link>
                    )}
                  </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GuildDirectory;
