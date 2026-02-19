import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { getApplications } from '@/lib/guild/mock-data';
import { GuildAdminList } from '@/components/guild/GuildAdminList';

const GuildAdmin = () => {
  const applications = getApplications();
  const pending = applications.filter((a) => ['submitted', 'under_review', 'changes_requested'].includes(a.status));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad">
          <Link to="/registry" className="text-sm text-primary hover:underline mb-6 inline-block">← Back to Registry</Link>
          <h1 className="text-2xl font-bold text-foreground mb-4">Registry admin</h1>
          <p className="text-muted-foreground mb-6">Pending applications: {pending.length}. (Protect this route with auth in production.)</p>
          <GuildAdminList applications={pending} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default GuildAdmin;
