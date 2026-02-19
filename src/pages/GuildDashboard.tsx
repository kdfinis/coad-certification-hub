import { useSearchParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { getApplicationById } from '@/lib/guild/mock-data';

const STATUS_LABELS: Record<string, string> = {
  submitted: 'Under Review',
  under_review: 'Under Review',
  changes_requested: 'Changes Requested',
  approved: 'Approved',
  rejected: 'Not Approved',
};

const GuildDashboard = () => {
  const [searchParams] = useSearchParams();
  const applicationId = searchParams.get('applicationId') ?? '';
  const application = applicationId ? getApplicationById(applicationId) : null;
  const status = application?.status ?? 'submitted';
  const label = STATUS_LABELS[status] ?? status;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad max-w-2xl">
          <Link to="/registry" className="text-sm text-primary hover:underline mb-6 inline-block">← Back to Registry</Link>
          <h1 className="text-2xl font-bold text-foreground mb-4">Your application</h1>
          {!application ? (
            <p className="text-muted-foreground">
              No application found. <Link to="/registry/apply" className="text-primary hover:underline">Submit an application</Link>.
            </p>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
              <p><span className="font-medium text-foreground">Status:</span> <span className="text-muted-foreground">{label}</span></p>
              {application.adminNotes && (
                <p><span className="font-medium text-foreground">Notes from review:</span> <span className="text-muted-foreground">{application.adminNotes}</span></p>
              )}
              {status === 'approved' && (
                <Link to="/registry/member" className="inline-block text-primary hover:underline">Go to member area →</Link>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GuildDashboard;
