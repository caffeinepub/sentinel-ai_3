import {
  AlertTriangle,
  CheckCircle,
  Loader2,
  Send,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Classification, Sentiment } from "../backend";
import { DashboardLayout } from "../components/Layout";
import { useAnalyzeReview, useSaveReview } from "../hooks/useBackend";
import type { AnalysisResult } from "../types";

function classificationIcon(c: Classification) {
  if (c === Classification.Real)
    return <CheckCircle className="w-6 h-6 text-emerald-400" />;
  if (c === Classification.Fake)
    return <XCircle className="w-6 h-6 text-red-400" />;
  return <AlertTriangle className="w-6 h-6 text-amber-400" />;
}

function classificationStyles(c: Classification) {
  if (c === Classification.Real)
    return {
      text: "text-emerald-400",
      bar: "bg-emerald-500",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/5",
    };
  if (c === Classification.Fake)
    return {
      text: "text-red-400",
      bar: "bg-red-500",
      border: "border-red-500/30",
      bg: "bg-red-500/5",
    };
  return {
    text: "text-amber-400",
    bar: "bg-amber-500",
    border: "border-amber-500/30",
    bg: "bg-amber-500/5",
  };
}

function sentimentBadge(s: Sentiment) {
  if (s === Sentiment.Positive)
    return (
      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium">
        Positive
      </span>
    );
  if (s === Sentiment.Negative)
    return (
      <span className="px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-medium">
        Negative
      </span>
    );
  return (
    <span className="px-2.5 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-medium">
      Neutral
    </span>
  );
}

const SAMPLE_REVIEWS = [
  {
    label: "Real example",
    text: "The product arrived on time and matched the description exactly. Build quality is solid — better than expected for the price. I've been using it daily for 3 weeks and it still performs great.",
  },
  {
    label: "Fake example",
    text: "AMAZING!!! BEST PRODUCT EVER!!! BUY NOW!!! CHANGED MY LIFE!!! 5 STARS!!! AMAZING!!! BUY IT!!!",
  },
  {
    label: "Neutral example",
    text: "Good product overall. Works as described. Delivery was fast. Will consider buying again.",
  },
];

export function AnalyzePage() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [savedId, setSavedId] = useState<bigint | null>(null);
  const analyzeReview = useAnalyzeReview();
  const saveReview = useSaveReview();

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setResult(null);
    setSavedId(null);
    try {
      const analysis = await analyzeReview.mutateAsync(text.trim());
      setResult(analysis);
      const id = await saveReview.mutateAsync({
        text: text.trim(),
        result: analysis,
      });
      setSavedId(id);
    } catch {
      // error handled via mutation state
    }
  };

  const styles = result ? classificationStyles(result.classification) : null;
  const confidencePercent = result ? Number(result.confidence) : 0;

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Analyse a Review
          </h1>
          <p className="text-muted-foreground mb-8">
            Paste any product or service review below. Our AI will classify it
            instantly.
          </p>
        </motion.div>

        {/* Textarea */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="rounded-2xl border border-border/60 bg-card p-6 mb-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={6}
              placeholder="Paste a review here to analyze its authenticity…"
              className="w-full bg-transparent text-foreground placeholder:text-muted-foreground text-sm leading-relaxed resize-none outline-none"
              data-ocid="analyze-textarea"
            />
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-border/40">
              <span className="text-xs text-muted-foreground">
                {text.length} characters
              </span>
              <button
                type="button"
                onClick={handleAnalyze}
                disabled={!text.trim() || analyzeReview.isPending}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105 disabled:opacity-50 disabled:scale-100"
                data-ocid="analyze-submit"
              >
                {analyzeReview.isPending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Analyze Review
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Sample reviews */}
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="text-xs text-muted-foreground self-center">
              Try a sample:
            </span>
            {SAMPLE_REVIEWS.map((sample) => (
              <button
                key={sample.label}
                type="button"
                onClick={() => setText(sample.text)}
                className="text-xs px-3 py-1.5 rounded-lg border border-border/60 bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth truncate max-w-[200px]"
                data-ocid={`sample-review-${sample.label.replace(/\s+/g, "-").toLowerCase()}`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Error state */}
        {analyzeReview.isError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 mb-6 text-sm text-destructive"
            data-ocid="analyze-error"
          >
            Analysis failed. Please try again.
          </motion.div>
        )}

        {/* Result card */}
        {result && styles && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={`rounded-2xl border ${styles.border} ${styles.bg} p-6`}
            data-ocid="analyze-result"
          >
            <div className="flex items-center gap-3 mb-5">
              {classificationIcon(result.classification)}
              <span
                className={`font-display font-bold text-3xl ${styles.text}`}
              >
                {result.classification}
              </span>
              <div className="ml-auto">{sentimentBadge(result.sentiment)}</div>
            </div>

            {/* Confidence bar */}
            <div className="mb-5">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Confidence</span>
                <span className={`font-semibold ${styles.text}`}>
                  {confidencePercent}%
                </span>
              </div>
              <div className="h-2 bg-muted/40 rounded-full overflow-hidden">
                <motion.div
                  className={`h-full ${styles.bar} rounded-full`}
                  initial={{ width: 0 }}
                  animate={{ width: `${confidencePercent}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                />
              </div>
            </div>

            {/* Reason */}
            <div className="rounded-xl bg-muted/20 p-4">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                AI Explanation
              </p>
              <p className="text-sm text-foreground leading-relaxed">
                {result.reason}
              </p>
            </div>

            {savedId !== null && (
              <p className="text-xs text-muted-foreground mt-4 text-right">
                ✓ Saved to history (ID: {savedId.toString()})
              </p>
            )}
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
