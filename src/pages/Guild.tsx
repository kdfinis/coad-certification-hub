import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { AwardNodeIcon, ShieldNodeIcon } from '@/components/ui/custom-icons';
import { Helmet } from 'react-helmet-async';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const WHY_EXISTS = [
  {
    title: 'Real verification in a noisy world',
    desc: "In a world of self-proclaimed \"AI experts,\" real verification matters. We review every application — portfolio, ethics, and live discussion — so the Registry stays credible.",
  },
  {
    title: 'Benefits for members',
    desc: 'Verifiable badge for LinkedIn/GitHub, public listing in our searchable registry, visibility to media and companies, and ongoing credibility via annual refresh.',
  },
  {
    title: 'Benefits for the ecosystem',
    desc: 'A reliable source of responsible AI talent: safety-aware, ethics-conscious, and aligned with EU AI Act principles. Not automatic — every entry is reviewed by the coad.ai team.',
  },
];

const HOW_IT_WORKS = [
  { step: 1, title: 'Submit application', desc: 'GitHub/portfolio, bio, and ethics agreement. We need to see your work and your commitment to responsible development.' },
  { step: 2, title: 'Human audit', desc: 'Our team reviews your materials, runs a short quiz on responsible AI, and may schedule an optional video call.' },
  { step: 3, title: 'Decision & badge', desc: 'Approved applicants receive a digital credential and are added to the public registry. Approval reflects demonstrated skill and responsibility — not guaranteed.' },
  { step: 4, title: 'Stay verified', desc: 'Annual light refresh: submit a new project or CPD so your listing and badge stay active.' },
];

const EXPERTS_TEASER = [
  { slug: 'john-dent', name: 'John Dent', tags: ['Agentic Systems', 'RAG Safety'], bio: 'Building safe, production-grade AI agents that respect the EU AI Act.', verifiedSince: 'February 2026' },
  { slug: 'alex-chen', name: 'Alex Chen', tags: ['Agentic Systems', 'RAG'], bio: 'Senior ML engineer focused on retrieval-augmented systems and EU AI Act alignment.', verifiedSince: 'January 2026' },
  { slug: 'maria-santos', name: 'Maria Santos', tags: ['Bias mitigation', 'Audit'], bio: 'Leads responsible AI initiatives in financial services; certified AIO track graduate.', verifiedSince: 'February 2026' },
  { slug: 'james-okonkwo', name: 'James Okonkwo', tags: ['Agents', 'Compliance'], bio: 'AI systems architect; helps teams implement human oversight and documentation.', verifiedSince: 'January 2026' },
];

const FAQ_ITEMS = [
  { q: 'Who can apply?', a: 'AI developers and practitioners with demonstrable work — portfolio, GitHub, or shipped projects. We look for both technical skill and awareness of responsible AI (safety, bias, transparency).' },
  { q: 'Is there a cost?', a: 'Application review may include a fee; membership tiers may apply. Details are provided when you start your application.' },
  { q: 'How long does verification take?', a: 'Typically 7–14 days from submission. We’ll keep you updated and may request a short video call.' },
  { q: 'What if I’m not approved?', a: 'We provide feedback so you can strengthen your application. You can reapply after addressing the feedback.' },
];

const Guild = () => (
  <>
    <Helmet>
      <title>Verified AI Experts Registry | coad.ai</title>
      <meta name="description" content="Human-verified directory of responsible AI professionals. Apply for your badge and join the registry today." />
    </Helmet>
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* 1. Hero */}
        <section className="relative min-h-[85vh] flex items-center bg-navy text-primary-foreground overflow-hidden py-16" id="registry-hero">
          <div className="container-coad relative z-10 pt-24 pb-16">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="space-y-6">
                <h1 className="text-4xl md:text-5xl font-bold">Verified AI Experts Registry</h1>
                <p className="text-xl text-white/95 font-medium">Human-Verified Directory of Responsible AI Professionals by coad.ai</p>
                <p className="text-lg text-white/85 max-w-xl">
                  coad.ai verifies experts through portfolio review, ethics assessment, and live discussion — so companies, media, and regulators can confidently connect with skilled, responsible AI builders.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/registry/apply">
                    <Button size="xl" variant="hero" className="bg-white text-navy hover:bg-gray-100 w-full sm:w-auto">Apply to Join the Registry</Button>
                  </Link>
                  <Link to="#verified-experts">
                    <Button size="xl" variant="outline" className="border-white/40 text-white hover:bg-white/10 w-full sm:w-auto">Browse Verified Experts</Button>
                  </Link>
                </div>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="rounded-2xl border-2 border-white/20 bg-white/5 backdrop-blur-sm p-8 flex flex-col items-center justify-center max-w-xs w-full">
                  <ShieldNodeIcon className="w-20 h-20 text-white/90" />
                  <span className="mt-4 text-sm font-semibold text-white/90">Verified by coad.ai</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Why This Exists / Value Proposition */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container-coad">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">Why This Exists</h2>
            <p className="text-lg text-muted-foreground text-center mb-12 max-w-2xl mx-auto">A natural extension of coad.ai’s mission: from student → certified practitioner → verified expert in a public, auditable registry.</p>
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {WHY_EXISTS.map((item) => (
                <div key={item.title} className="bg-muted/40 rounded-xl p-6 border border-border h-full flex flex-col">
                  <h3 className="text-lg font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-sm text-muted-foreground flex-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. How Verification Works */}
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="container-coad">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">How Verification Works</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {HOW_IT_WORKS.map((item) => (
                <div key={item.step} className="bg-white rounded-xl p-6 h-full flex flex-col border border-border">
                  <span className="text-sm font-semibold text-primary mb-2">Step {item.step}</span>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm flex-1">{item.desc}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground mt-6 max-w-xl mx-auto">Approval rate reflects demonstrated skill and responsibility — not guaranteed.</p>
          </div>
        </section>

        {/* 4. Meet the Verified Experts */}
        <section className="py-16 md:py-24 bg-white" id="verified-experts">
          <div className="container-coad">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">Verified Experts</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {EXPERTS_TEASER.map((profile) => (
                <Link key={profile.slug} to={`/registry/experts/${profile.slug}`} className="bg-muted/40 rounded-xl p-6 border border-border block hover:border-primary/30 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <AwardNodeIcon className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-primary uppercase tracking-wide">Verified</span>
                  </div>
                  <h3 className="font-semibold text-foreground">{profile.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{profile.tags.join(' · ')}</p>
                  <p className="text-sm text-muted-foreground mt-3">{profile.bio}</p>
                  <p className="text-xs text-muted-foreground mt-3">Verified since {profile.verifiedSince}</p>
                  <span className="text-sm text-primary font-medium mt-3 inline-block">View profile →</span>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/registry/directory"><Button variant="outline">View Full Registry</Button></Link>
            </div>
          </div>
        </section>

        {/* 5. Safety & Responsibility First */}
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="container-coad">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">Safety & Responsibility First</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We align with EU AI Act principles: bias mitigation, transparency, and explainability. Our audit assesses awareness of risks, ethical project examples, and commitment to responsible development.
              </p>
              <p className="text-muted-foreground leading-relaxed">From teaching practical AI to verifying those who build it responsibly — the Registry is the next step for coad.ai learners and the wider community.</p>
            </div>
          </div>
        </section>

        {/* 6. For Companies & Media */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container-coad text-center max-w-2xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">For Companies & Media</h2>
            <p className="text-muted-foreground mb-6">Looking for trusted AI voices? Search our registry or contact us for expert quotes and recommendations.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/registry/directory"><Button variant="outline">Search the Registry</Button></Link>
              <a href="mailto:contact@coad.ai"><Button variant="ghost">Contact us</Button></a>
            </div>
          </div>
        </section>

        {/* 7. Final CTA */}
        <section className="py-16 md:py-24 bg-navy text-primary-foreground">
          <div className="container-coad text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Ready to Get Verified?</h2>
            <Link to="/registry/apply"><Button size="xl" variant="hero" className="bg-white text-navy hover:bg-gray-100">Start Your Application</Button></Link>
            <p className="text-sm text-white/80 mt-6 max-w-md mx-auto">coad.ai learners get priority review — your projects already count.</p>
            <p className="text-xs text-white/60 mt-4">Independent verification by coad.ai — not an official government registry.</p>
          </div>
        </section>

        {/* 8. FAQ */}
        <section className="py-16 md:py-24 bg-muted/40">
          <div className="container-coad max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 text-center">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger className="text-left">{item.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  </>
);

export default Guild;
