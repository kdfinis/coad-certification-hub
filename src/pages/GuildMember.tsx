import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';

const GuildMember = () => (
  <div className="min-h-screen bg-background">
    <Header />
    <main className="pt-24 pb-16">
      <div className="container-coad max-w-2xl">
        <Link to="/registry" className="text-sm text-primary hover:underline mb-6 inline-block">← Back to Registry</Link>
        <h1 className="text-2xl font-bold text-foreground mb-4">Member area</h1>
        <p className="text-muted-foreground mb-6">Edit your profile, view your badge, and access member-only resources. (Connect auth and DB to enable.)</p>
        <div className="rounded-2xl border border-border bg-card p-6 space-y-2">
          <p className="text-sm text-muted-foreground">Your coad.ai Trusted AI Expert badge will appear here.</p>
          <p className="text-sm text-muted-foreground">Monthly resources and job leads: coming soon.</p>
          <Link to="/registry/directory" className="text-sm text-primary hover:underline inline-block mt-2">View AI Press Directory →</Link>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export default GuildMember;
