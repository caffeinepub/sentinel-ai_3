import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle, Shield, Sparkles, Zap } from "lucide-react";
import { motion } from "motion/react";
import { PublicLayout } from "../components/Layout";
import { PublicNavBar } from "../components/NavBar";

const STATS = [
  { value: "2M+", label: "Reviews analyzed" },
  { value: "97.3%", label: "Accuracy rate" },
  { value: "Free", label: "To get started" },
];

const FEATURES = [
  {
    icon: Zap,
    title: "Instant Analysis",
    description:
      "Classify any review as Real, Suspicious, or Fake in under 2 seconds using advanced NLP heuristics.",
  },
  {
    icon: Shield,
    title: "Pattern Detection",
    description:
      "Detects repetitive phrasing, excessive positivity, lack of detail, and spam-like structures.",
  },
  {
    icon: Sparkles,
    title: "Sentiment Insights",
    description:
      "Understand the emotional tone — Positive, Neutral, or Negative — alongside the authenticity score.",
  },
  {
    icon: CheckCircle,
    title: "Full History",
    description:
      "All analyzed reviews are saved to your account with timestamps, results, and explanations.",
  },
];

const RESULT_EXAMPLES = [
  {
    label: "Real",
    color: "text-emerald-400",
    bar: "bg-emerald-500",
    barWidth: "w-[85%]",
    glowClass: "glow-success",
    borderClass: "border-emerald-500/30",
    bgClass: "bg-emerald-500/5",
    confidence: "85%",
    text: "The battery life is impressive — lasted through a full workday with moderate usage. The build quality feels solid and the screen is crisp. Setup took less than 10 minutes.",
    sentiment: "Positive",
  },
  {
    label: "Suspicious",
    color: "text-amber-400",
    bar: "bg-amber-500",
    barWidth: "w-[62%]",
    glowClass: "",
    borderClass: "border-amber-500/30",
    bgClass: "bg-amber-500/5",
    confidence: "62%",
    text: "Amazing product! So amazing! The best I've ever used. Amazing quality! Will definitely buy again. Amazing!!",
    sentiment: "Positive",
  },
  {
    label: "Fake",
    color: "text-red-400",
    bar: "bg-red-500",
    barWidth: "w-[91%]",
    glowClass: "glow-destructive",
    borderClass: "border-red-500/30",
    bgClass: "bg-red-500/5",
    confidence: "91%",
    text: "BEST PRODUCT EVER!!! Buy now!!! Amazing results!! Life changing!! 5 stars!!! Everyone should buy this!!!",
    sentiment: "Positive",
  },
];

function ResultCard({
  example,
  delay,
}: {
  example: (typeof RESULT_EXAMPLES)[0];
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className={`rounded-xl border p-5 ${example.borderClass} ${example.bgClass} card-hover`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className={`font-display font-bold text-xl ${example.color}`}>
          {example.label}
        </span>
        <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
          {example.sentiment}
        </span>
      </div>
      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
        {example.text}
      </p>
      <div>
        <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
          <span>Confidence</span>
          <span className={`font-semibold ${example.color}`}>
            {example.confidence}
          </span>
        </div>
        <div className="h-1.5 bg-muted/50 rounded-full overflow-hidden">
          <div
            className={`h-full ${example.bar} ${example.barWidth} rounded-full`}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function HomePage() {
  return (
    <PublicLayout>
      <div className="min-h-screen bg-background">
        <PublicNavBar />

        {/* Hero */}
        <section className="relative pt-32 pb-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-60" />
          <div
            className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />

          <div className="relative max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8"
            >
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Review Intelligence
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-tight mb-6"
            >
              Detecting inauthentic
              <br />
              content <span className="gradient-text">with AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              Sentinel AI uses advanced NLP heuristics to classify reviews as
              Real, Suspicious, or Fake — giving you confidence scores,
              sentiment analysis, and detailed explanations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/signup"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base glow-primary transition-smooth hover:scale-105 animate-pulse-glow"
                data-ocid="hero-cta-analyze"
              >
                Analyse a Review Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#how-it-works"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border/60 bg-muted/20 text-foreground font-semibold text-base hover:bg-muted/40 transition-smooth"
                data-ocid="hero-cta-how"
              >
                How it works
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex items-center justify-center gap-8 sm:gap-16 mt-16"
            >
              {STATS.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="font-display font-bold text-2xl sm:text-3xl gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Result Cards Preview */}
        <section className="py-20 px-4 bg-muted/20">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
                See it in action
              </h2>
              <p className="text-muted-foreground text-lg">
                Real examples of what Sentinel AI detects
              </p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {RESULT_EXAMPLES.map((ex, i) => (
                <ResultCard key={ex.label} example={ex} delay={i * 0.12} />
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-20 px-4 bg-background">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
                How it works
              </h2>
              <p className="text-muted-foreground text-lg">
                Powered by rule-based NLP heuristics — no external APIs
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl border border-border/60 bg-card p-6 card-hover"
                >
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4 glow-primary">
                    <feature.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-20 px-4 bg-muted/20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-primary/20 bg-primary/5 p-12"
            >
              <Shield className="w-12 h-12 text-primary mx-auto mb-6 glow-primary" />
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
                Start detecting fake reviews today
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Free to use. No credit card required.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base glow-primary transition-smooth hover:scale-105"
                data-ocid="cta-banner-signup"
              >
                Create free account
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </div>
    </PublicLayout>
  );
}
