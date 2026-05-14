import { HypeButton } from "@/components/HypeButton";
// Full-screen landing page with animated hero, Hype27 branding, ICP login
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "@tanstack/react-router";
import { MessageCircle, TrendingUp, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

const features = [
  {
    icon: TrendingUp,
    title: "Live Feed",
    desc: "Real-time posts from people you follow",
  },
  {
    icon: Users,
    title: "Community",
    desc: "Follow creators and build your audience",
  },
  {
    icon: MessageCircle,
    title: "Conversations",
    desc: "Comment, react, and stay connected",
  },
];

export default function LandingPage() {
  const { isAuthenticated, isOnboarded, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate({ to: isOnboarded ? "/feed" : "/onboarding" });
    }
  }, [isAuthenticated, isOnboarded, isLoading, navigate]);

  return (
    <div className="min-h-screen bg-background overflow-hidden relative flex flex-col">
      {/* Animated gradient orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] animate-pulse" />
        <div
          className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] rounded-full bg-secondary/20 blur-[120px] animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-[40%] left-[50%] w-[300px] h-[300px] rounded-full bg-primary/10 blur-[80px] animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      {/* Hero background image */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "url('/assets/generated/hype27-hero-bg.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between px-6 py-4 md:px-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-electric">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-2xl font-display font-bold text-foreground tracking-tight">
              Hype<span className="text-primary">27</span>
            </div>
            <div className="text-xs text-muted-foreground hidden sm:block">
              Feel the Hype.
            </div>
          </div>
        </div>
        <HypeButton
          variant="secondary"
          size="sm"
          onClick={login}
          data-ocid="header.login_button"
        >
          Sign In
        </HypeButton>
      </header>

      {/* Hero section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-3xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6 text-sm text-primary border border-primary/30">
            <Zap className="w-3.5 h-3.5" />
            <span>The next-gen social platform</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-6 leading-tight tracking-tight">
            Feel the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Hype.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            The social platform for{" "}
            <strong className="text-foreground">now</strong>. Share moments,
            follow creators, and join the conversation — all in one place.
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <HypeButton
              size="lg"
              variant="primary"
              onClick={login}
              isLoading={isLoading}
              data-ocid="hero.login_button"
              className="min-w-[220px] text-base py-4 glow-electric"
            >
              <Zap className="w-5 h-5" />
              Get Started Free
            </HypeButton>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl w-full"
        >
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="glass rounded-xl p-5 text-center group hover:bg-white/10 transition-smooth"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center mx-auto mb-3 group-hover:glow-electric transition-smooth">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 text-xs text-muted-foreground border-t border-white/10">
        © {new Date().getFullYear()}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
          target="_blank"
          rel="noreferrer"
          className="text-primary hover:underline"
        >
          caffeine.ai
        </a>
      </footer>
    </div>
  );
}
