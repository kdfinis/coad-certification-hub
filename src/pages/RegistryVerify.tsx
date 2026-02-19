import { useParams, Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Helmet } from 'react-helmet-async';
import { getExpertBySlug } from '@/lib/guild/experts-data';
import { ShieldNodeIcon } from '@/components/ui/custom-icons';
import NotFound from './NotFound';

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-GB', { month: 'long', day: 'numeric', year: 'numeric' });
  } catch {
    return iso;
  }
}

/** Public verification record page – signed summary, no login. */
export default function RegistryVerify() {
  const { slug } = useParams<{ slug: string }>();
  const expert = slug ? getExpertBySlug(slug) : null;

  if (!expert) return <NotFound />;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Verification record – {expert.fullName} | coad.ai Registry</title>
        <meta name="description" content={`Official verification record for ${expert.fullName}, Verified AI Expert.`} />
      </Helmet>
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad max-w-2xl mx-auto px-4">
          <div className="border border-border rounded-xl bg-muted/30 p-8">
            <div className="flex items-center gap-3 mb-6">
              <ShieldNodeIcon className="w-10 h-10 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">Official verification record</h1>
            </div>
            <p className="text-muted-foreground mb-4">
              This page confirms that the following professional has been human-audited and verified by the coad.ai team for the Verified AI Experts Registry.
            </p>
            <dl className="space-y-2 text-sm">
              <div>
                <dt className="font-semibold text-foreground">Name</dt>
                <dd className="text-muted-foreground">{expert.fullName}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Title</dt>
                <dd className="text-muted-foreground">{expert.title}</dd>
              </div>
              <div>
                <dt className="font-semibold text-foreground">Verified on</dt>
                <dd className="text-muted-foreground">{formatDate(expert.verifiedAt)}</dd>
              </div>
              {expert.reVerifiedAt && (
                <div>
                  <dt className="font-semibold text-foreground">Re-verified on</dt>
                  <dd className="text-muted-foreground">{formatDate(expert.reVerifiedAt)}</dd>
                </div>
              )}
            </dl>
            <p className="text-xs text-muted-foreground mt-6">
              Independent verification by coad.ai. Not an official government or standards body.
            </p>
            <Link to={`/registry/experts/${expert.slug}`} className="text-primary hover:underline text-sm font-medium mt-4 inline-block">
              View full profile →
            </Link>
          </div>
          <p className="text-center mt-6">
            <Link to="/registry" className="text-muted-foreground hover:text-primary text-sm">Back to Registry</Link>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
