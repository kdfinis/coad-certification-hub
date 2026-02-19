import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { GuildApplicationForm } from '@/components/guild/GuildApplicationForm';
import { Helmet } from 'react-helmet-async';

const GuildApply = () => (
  <>
    <Helmet>
      <title>Apply to the Registry | Verified AI Experts Registry | coad.ai</title>
    </Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container-coad">
          <Link to="/registry" className="text-sm text-primary hover:underline mb-6 inline-block">← Back to Registry</Link>
          <h1 className="text-2xl font-bold text-foreground mb-2">Apply to the Verified AI Experts Registry</h1>
          <p className="text-muted-foreground mb-6">Complete the form below. After submission we'll review your portfolio and may invite you for a short video call.</p>
          <p className="text-sm text-muted-foreground mb-8">
            <Link to="/registry" className="text-primary hover:underline">How it works</Link>
            {' · '}
            <Link to="/registry/directory" className="text-primary hover:underline">View directory</Link>
          </p>
          <GuildApplicationForm />
        </div>
      </main>
      <Footer />
    </div>
  </>
);

export default GuildApply;
