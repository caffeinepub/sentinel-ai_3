import { CheckCircle, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { DashboardLayout } from "../components/Layout";

type FeedbackState = "idle" | "submitting" | "success";

export function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [state, setState] = useState<FeedbackState>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    setState("submitting");
    await new Promise((r) => setTimeout(r, 700));
    setState("success");
  };

  const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

  return (
    <DashboardLayout>
      <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-2">
            Share Feedback
          </h1>
          <p className="text-muted-foreground text-lg mb-8">
            Help us improve Sentinel AI. Your feedback is reviewed by our team.
          </p>
        </motion.div>

        {state === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center"
            data-ocid="feedback-success"
          >
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
            <h2 className="font-display font-bold text-2xl text-foreground mb-2">
              Thank you!
            </h2>
            <p className="text-muted-foreground mb-2">
              You rated us {ratingLabels[rating]} ({rating}/5 stars).
            </p>
            <p className="text-muted-foreground text-sm">
              Your feedback helps us build a better product.
            </p>
            <button
              type="button"
              onClick={() => {
                setState("idle");
                setRating(0);
                setFeedback("");
              }}
              className="mt-6 px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105"
            >
              Submit another
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-border/60 bg-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Star rating */}
              <div>
                <p className="text-sm font-medium text-foreground mb-4">
                  How would you rate Sentinel AI?
                </p>
                <div
                  className="flex items-center gap-2"
                  data-ocid="feedback-stars"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-smooth hover:scale-110 focus:outline-none"
                      aria-label={`Rate ${star} stars`}
                      data-ocid={`star-${star}`}
                    >
                      <Star
                        className={`w-9 h-9 transition-smooth ${
                          star <= (hoverRating || rating)
                            ? "fill-amber-400 text-amber-400"
                            : "text-muted-foreground/40"
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {(hoverRating || rating) > 0 && (
                  <p className="text-sm text-primary mt-2 font-medium">
                    {ratingLabels[hoverRating || rating]}
                  </p>
                )}
              </div>

              {/* Feedback text */}
              <div>
                <label
                  htmlFor="feedback-text"
                  className="block text-sm font-medium text-foreground mb-1.5"
                >
                  Tell us more{" "}
                  <span className="text-muted-foreground font-normal">
                    (optional)
                  </span>
                </label>
                <textarea
                  id="feedback-text"
                  rows={4}
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth resize-none"
                  placeholder="What do you like? What can we improve?"
                  data-ocid="feedback-text"
                />
              </div>

              <button
                type="submit"
                disabled={rating === 0 || state === "submitting"}
                className="w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm glow-primary transition-smooth hover:scale-[1.02] disabled:opacity-50 disabled:scale-100"
                data-ocid="feedback-submit"
              >
                {state === "submitting" ? "Submitting…" : "Submit feedback"}
              </button>

              {rating === 0 && (
                <p className="text-xs text-muted-foreground text-center -mt-4">
                  Please select a star rating to submit
                </p>
              )}
            </form>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
