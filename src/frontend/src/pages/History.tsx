import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Loader2,
  Trash2,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { Classification, Sentiment } from "../backend";
import { DashboardLayout } from "../components/Layout";
import {
  useClearHistory,
  useDeleteReview,
  useHistory,
} from "../hooks/useBackend";
import type { ReviewEntry } from "../types";

function classificationBadge(c: Classification) {
  if (c === Classification.Real)
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-semibold">
        <CheckCircle className="w-3 h-3" />
        Real
      </span>
    );
  if (c === Classification.Fake)
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-semibold">
        <XCircle className="w-3 h-3" />
        Fake
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-semibold">
      <AlertTriangle className="w-3 h-3" />
      Suspicious
    </span>
  );
}

function sentimentBadge(s: Sentiment) {
  if (s === Sentiment.Positive)
    return (
      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs">
        Positive
      </span>
    );
  if (s === Sentiment.Negative)
    return (
      <span className="px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs">
        Negative
      </span>
    );
  return (
    <span className="px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground text-xs">
      Neutral
    </span>
  );
}

function confidenceColor(c: Classification) {
  if (c === Classification.Real) return "bg-emerald-500";
  if (c === Classification.Fake) return "bg-red-500";
  return "bg-amber-500";
}

function HistoryCard({
  entry,
  onDelete,
}: { entry: ReviewEntry; onDelete: (id: bigint) => void }) {
  const [deleting, setDeleting] = useState(false);
  const date = new Date(Number(entry.timestamp) / 1_000_000);
  const confidence = Number(entry.result.confidence);

  const handleDelete = async () => {
    setDeleting(true);
    onDelete(entry.id);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      className="rounded-xl border border-border/60 bg-card p-5 card-hover"
      data-ocid="history-card"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 flex-wrap">
          {classificationBadge(entry.result.classification)}
          {sentimentBadge(entry.result.sentiment)}
        </div>
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth flex-shrink-0 disabled:opacity-40"
          aria-label="Delete review"
          data-ocid="delete-review-btn"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      <p className="text-sm text-foreground mb-3 line-clamp-2 leading-relaxed">
        {entry.text}
      </p>

      {/* Confidence bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs text-muted-foreground mb-1">
          <span>Confidence</span>
          <span>{confidence}%</span>
        </div>
        <div className="h-1.5 bg-muted/40 rounded-full overflow-hidden">
          <div
            className={`h-full ${confidenceColor(entry.result.classification)} rounded-full`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>

      <p className="text-xs text-muted-foreground italic mb-2 line-clamp-1">
        {entry.result.reason}
      </p>

      <div className="flex items-center gap-1 text-xs text-muted-foreground">
        <Clock className="w-3 h-3" />
        {date.toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })}
      </div>
    </motion.div>
  );
}

export function HistoryPage() {
  const { data: history, isLoading } = useHistory();
  const deleteReview = useDeleteReview();
  const clearHistory = useClearHistory();
  const [clearing, setClearing] = useState(false);

  const handleDelete = (id: bigint) => {
    deleteReview.mutate(id);
  };

  const handleClear = async () => {
    setClearing(true);
    clearHistory.mutate(undefined, { onSettled: () => setClearing(false) });
  };

  const sorted = history
    ? [...history].sort((a, b) => Number(b.timestamp) - Number(a.timestamp))
    : [];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start justify-between flex-wrap gap-4 mb-8"
        >
          <div>
            <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
              History
            </h1>
            <p className="text-muted-foreground">
              All your analyzed reviews in one place.
            </p>
          </div>
          {sorted.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              disabled={clearing || clearHistory.isPending}
              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-destructive/30 bg-destructive/5 text-destructive text-sm font-medium hover:bg-destructive/15 transition-smooth disabled:opacity-50"
              data-ocid="clear-history-btn"
            >
              {clearing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
              Clear all
            </button>
          )}
        </motion.div>

        {isLoading && (
          <div
            className="flex items-center justify-center py-24"
            data-ocid="history-loading"
          >
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        )}

        {!isLoading && sorted.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-24 text-center"
            data-ocid="history-empty"
          >
            <Clock className="w-12 h-12 text-muted-foreground/40 mb-4" />
            <h3 className="font-display font-semibold text-xl text-foreground mb-2">
              No history yet
            </h3>
            <p className="text-muted-foreground text-sm mb-6">
              Analyze your first review and it'll appear here.
            </p>
            <Link
              to="/dashboard/analyze"
              className="px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105"
              data-ocid="history-cta"
            >
              Analyze a review
            </Link>
          </motion.div>
        )}

        {!isLoading && sorted.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4" data-ocid="history-list">
            {sorted.map((entry) => (
              <HistoryCard
                key={entry.id.toString()}
                entry={entry}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
