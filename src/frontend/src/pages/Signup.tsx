import { Link, useNavigate } from "@tanstack/react-router";
import { Shield } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

export function SignupPage() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    const result = signup(name, email, password);
    setLoading(false);
    if (result.success) {
      navigate({ to: "/dashboard/analyze" });
    } else {
      setError(result.error ?? "Signup failed.");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div
        className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full opacity-8 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl text-foreground">
              Sentinel <span className="gradient-text">AI</span>
            </span>
          </Link>
          <h1 className="font-display font-bold text-2xl text-foreground mt-6 mb-2">
            Create your account
          </h1>
          <p className="text-muted-foreground text-sm">
            Start detecting fake reviews for free
          </p>
        </div>

        <div className="rounded-2xl border border-border/60 bg-card p-8 shadow-elevated">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Full name
              </label>
              <input
                id="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth"
                placeholder="Alex Johnson"
                data-ocid="signup-name"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth"
                placeholder="you@example.com"
                data-ocid="signup-email"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-foreground mb-1.5"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth"
                placeholder="Min. 6 characters"
                data-ocid="signup-password"
              />
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3"
                data-ocid="signup-error"
              >
                {error}
              </motion.div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm glow-primary transition-smooth hover:scale-[1.02] disabled:opacity-60 disabled:scale-100"
              data-ocid="signup-submit"
            >
              {loading ? "Creating account…" : "Create free account"}
            </button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-primary hover:text-primary/80 font-medium transition-smooth"
              data-ocid="signup-login-link"
            >
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
