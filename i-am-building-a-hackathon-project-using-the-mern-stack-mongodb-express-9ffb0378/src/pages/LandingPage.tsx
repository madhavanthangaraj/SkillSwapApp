import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeftRight, Users, Calendar, Star, MessageCircle, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: BookOpen, title: 'List Your Skills', desc: 'Share what you can teach and what you want to learn' },
    { icon: Users, title: 'Smart Matching', desc: 'Get matched with users whose skills complement yours' },
    { icon: MessageCircle, title: 'Real-Time Chat', desc: 'Communicate with your match after accepting requests' },
    { icon: Calendar, title: 'Schedule Sessions', desc: 'Plan learning sessions with date, time, and topic' },
    { icon: Star, title: 'Leave Reviews', desc: 'Rate and review your skill exchange experiences' },
    { icon: ArrowLeftRight, title: 'No Money Needed', desc: 'Pure skill-for-skill exchange, no currency involved' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 py-24 text-center">
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-3xl"
        >
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl gradient-primary shadow-glow">
            <ArrowLeftRight className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="font-display text-5xl font-bold leading-tight text-foreground md:text-6xl">
            Exchange Skills,
            <br />
            <span className="text-primary">Not Money</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            A peer-to-peer platform where you trade skills directly. Teach what you know, learn what you love — no money required.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button size="lg" onClick={() => navigate('/signup')}>
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" onClick={() => navigate('/login')}>
              Sign In
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-display text-3xl font-bold text-foreground">How It Works</h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-muted-foreground">
            Simple, practical, and built for real skill exchange
          </p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-border bg-card p-6 shadow-card transition-all hover:shadow-elevated"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <f.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-foreground">{f.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-2xl rounded-2xl gradient-primary p-12 text-center shadow-glow">
          <h2 className="font-display text-3xl font-bold text-primary-foreground">Ready to Start Swapping?</h2>
          <p className="mt-2 text-primary-foreground/80">Join the community and exchange your first skill today.</p>
          <Button
            size="lg"
            variant="secondary"
            className="mt-6"
            onClick={() => navigate('/signup')}
          >
            Create Free Account
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-8 text-center">
        <p className="text-sm text-muted-foreground">© 2024 SkillSwap — Hackathon MVP</p>
      </footer>
    </div>
  );
};

export default LandingPage;
