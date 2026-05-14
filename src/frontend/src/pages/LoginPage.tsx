import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
// Centered login card with Hype27 branding and Internet Identity
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "@tanstack/react-router";
import { ShieldCheck, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";

export default function LoginPage() {
  const { isAuthenticated, isOnboarded, isLoading, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate({ to: isOnboarded ? "/feed" : "/onboarding" });
    }
  }, [isAuthenticated, isOnboarded, isLoading, navigate]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-secondary/15 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        className="w-full max-w-sm"
      >
        <HypeCard padding="lg" className="text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-electric">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <div className="text-2xl font-display font-bold text-foreground">
                Hype<span className="text-primary">27</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Feel the Hype.
              </div>
            </div>
          </div>

          <h1 className="text-xl font-semibold text-foreground mb-2">
            Welcome back
          </h1>
          <p className="text-sm text-muted-foreground mb-8">
            Sign in with Internet Identity to continue your journey.
          </p>

          <HypeButton
            variant="primary"
            size="lg"
            onClick={login}
            isLoading={isLoading}
            data-ocid="login.submit_button"
            className="w-full glow-electric mb-4"
          >
            <ShieldCheck className="w-5 h-5" />
            Login with Internet Identity
          </HypeButton>

          <p className="text-xs text-muted-foreground">
            Secure, privacy-first authentication powered by the Internet
            Computer.
          </p>
        </HypeCard>

        <p className="text-center text-xs text-muted-foreground mt-6">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </motion.div>
    </div>
  );
}
