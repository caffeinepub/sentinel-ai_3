import { Link } from "@tanstack/react-router";
import {
  Brain,
  CheckCircle,
  Globe,
  Shield,
  TrendingDown,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { DashboardLayout } from "../components/Layout";

const STATS = [
  { value: "4.3B", label: "Fake reviews online", icon: TrendingDown },
  { value: "$152B", label: "Consumer losses annually", icon: Globe },
  { value: "97.3%", label: "Sentinel AI accuracy", icon: Shield },
  { value: "2M+", label: "Reviews analyzed", icon: Brain },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Submit Your Review",
    description:
      "Paste any product or service review into the text field on the Analyze page.",
  },
  {
    step: "02",
    title: "NLP Analysis",
    description:
      "Our rule-based NLP engine checks for repetitive patterns, excessive positivity, lack of detail, spam signals, and sentiment consistency.",
  },
  {
    step: "03",
    title: "Classification",
    description:
      "The review is classified as Real, Suspicious, or Fake with a confidence score and a human-readable explanation.",
  },
  {
    step: "04",
    title: "Saved to History",
    description:
      "Every analysis is saved securely to your account, so you can review past results anytime.",
  },
];

const DETECTION_SIGNALS = [
  "Repetitive or duplicate phrases",
  "Excessive use of exclamation marks",
  "Overly generic praise without specifics",
  "Short low-detail reviews with high ratings",
  "Promotional language and call-to-action patterns",
  "Inconsistency between sentiment and rating",
  "Unusual capitalization patterns",
  "Lack of personal experience details",
];

export function AboutPage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-4">
            <Brain className="w-3.5 h-3.5" />
            AI-Powered Intelligence
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            About Sentinel AI
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed mb-10">
            Fake reviews are a $152B problem. Sentinel AI uses advanced NLP
            heuristics to fight back — giving consumers, researchers, and
            businesses the tools to identify inauthentic content at scale.
          </p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-xl border border-border/60 bg-card p-5 text-center"
            >
              <stat.icon className="w-5 h-5 text-primary mx-auto mb-2" />
              <div className="font-display font-bold text-2xl gradient-text">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* How it works */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="font-display font-bold text-2xl text-foreground mb-6">
            How it works
          </h2>
          <div className="space-y-4">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.step}
                className="flex gap-5 rounded-xl border border-border/60 bg-card p-5"
              >
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 text-primary-foreground font-display font-bold text-sm glow-primary">
                  {step.step}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Detection signals */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl border border-primary/20 bg-primary/5 p-8 mb-10"
        >
          <div className="flex items-center gap-3 mb-5">
            <Zap className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-xl text-foreground">
              What we detect
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {DETECTION_SIGNALS.map((signal) => (
              <div
                key={signal}
                className="flex items-center gap-2.5 text-sm text-foreground"
              >
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
                {signal}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Privacy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="rounded-xl border border-border/60 bg-card p-6 mb-8 flex items-start gap-4"
        >
          <Users className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-foreground mb-2">
              Privacy First
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              All processing happens on the Internet Computer blockchain. No
              data is sent to external APIs. Your review history is stored
              securely in your canister.
            </p>
          </div>
        </motion.div>

        <div className="text-center">
          <Link
            to="/dashboard/analyze"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl gradient-primary text-primary-foreground font-semibold glow-primary transition-smooth hover:scale-105"
            data-ocid="about-cta"
          >
            Try it now
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
}
