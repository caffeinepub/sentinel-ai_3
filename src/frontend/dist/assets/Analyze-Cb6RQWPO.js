import { r as reactExports, j as jsxRuntimeExports } from "./index-CeKBUt69.js";
import { u as useAnalyzeReview, a as useSaveReview, L as LoaderCircle, C as Classification, b as CircleX, T as TriangleAlert, S as Sentiment } from "./useBackend-Dh-UW7tf.js";
import { D as DashboardLayout, C as CircleCheckBig } from "./Layout-BCnIKFfa.js";
import { m as motion } from "./proxy-AGpwkiCo.js";
import { S as Send } from "./send-EBuKlQxz.js";
function classificationIcon(c) {
  if (c === Classification.Real)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-6 h-6 text-emerald-400" });
  if (c === Classification.Fake)
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-6 h-6 text-red-400" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-6 h-6 text-amber-400" });
}
function classificationStyles(c) {
  if (c === Classification.Real)
    return {
      text: "text-emerald-400",
      bar: "bg-emerald-500",
      border: "border-emerald-500/30",
      bg: "bg-emerald-500/5"
    };
  if (c === Classification.Fake)
    return {
      text: "text-red-400",
      bar: "bg-red-500",
      border: "border-red-500/30",
      bg: "bg-red-500/5"
    };
  return {
    text: "text-amber-400",
    bar: "bg-amber-500",
    border: "border-amber-500/30",
    bg: "bg-amber-500/5"
  };
}
function sentimentBadge(s) {
  if (s === Sentiment.Positive)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-medium", children: "Positive" });
  if (s === Sentiment.Negative)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-medium", children: "Negative" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2.5 py-1 rounded-full bg-muted/50 text-muted-foreground text-xs font-medium", children: "Neutral" });
}
const SAMPLE_REVIEWS = [
  {
    label: "Real example",
    text: "The product arrived on time and matched the description exactly. Build quality is solid — better than expected for the price. I've been using it daily for 3 weeks and it still performs great."
  },
  {
    label: "Fake example",
    text: "AMAZING!!! BEST PRODUCT EVER!!! BUY NOW!!! CHANGED MY LIFE!!! 5 STARS!!! AMAZING!!! BUY IT!!!"
  },
  {
    label: "Neutral example",
    text: "Good product overall. Works as described. Delivery was fast. Will consider buying again."
  }
];
function AnalyzePage() {
  const [text, setText] = reactExports.useState("");
  const [result, setResult] = reactExports.useState(null);
  const [savedId, setSavedId] = reactExports.useState(null);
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
        result: analysis
      });
      setSavedId(id);
    } catch {
    }
  };
  const styles = result ? classificationStyles(result.classification) : null;
  const confidencePercent = result ? Number(result.confidence) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: "Analyse a Review" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-8", children: "Paste any product or service review below. Our AI will classify it instantly." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4, delay: 0.1 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border/60 bg-card p-6 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                value: text,
                onChange: (e) => setText(e.target.value),
                rows: 6,
                placeholder: "Paste a review here to analyze its authenticity…",
                className: "w-full bg-transparent text-foreground placeholder:text-muted-foreground text-sm leading-relaxed resize-none outline-none",
                "data-ocid": "analyze-textarea"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4 pt-4 border-t border-border/40", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                text.length,
                " characters"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: handleAnalyze,
                  disabled: !text.trim() || analyzeReview.isPending,
                  className: "flex items-center gap-2 px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105 disabled:opacity-50 disabled:scale-100",
                  "data-ocid": "analyze-submit",
                  children: analyzeReview.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }),
                    "Analyzing…"
                  ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { className: "w-4 h-4" }),
                    "Analyze Review"
                  ] })
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground self-center", children: "Try a sample:" }),
            SAMPLE_REVIEWS.map((sample) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setText(sample.text),
                className: "text-xs px-3 py-1.5 rounded-lg border border-border/60 bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-smooth truncate max-w-[200px]",
                "data-ocid": `sample-review-${sample.label.replace(/\s+/g, "-").toLowerCase()}`,
                children: sample.label
              },
              sample.label
            ))
          ] })
        ]
      }
    ),
    analyzeReview.isError && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "rounded-xl border border-destructive/30 bg-destructive/5 p-4 mb-6 text-sm text-destructive",
        "data-ocid": "analyze-error",
        children: "Analysis failed. Please try again."
      }
    ),
    result && styles && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: `rounded-2xl border ${styles.border} ${styles.bg} p-6`,
        "data-ocid": "analyze-result",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-5", children: [
            classificationIcon(result.classification),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `font-display font-bold text-3xl ${styles.text}`,
                children: result.classification
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-auto", children: sentimentBadge(result.sentiment) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Confidence" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: `font-semibold ${styles.text}`, children: [
                confidencePercent,
                "%"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 bg-muted/40 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                className: `h-full ${styles.bar} rounded-full`,
                initial: { width: 0 },
                animate: { width: `${confidencePercent}%` },
                transition: { duration: 1.2, ease: "easeOut" }
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl bg-muted/20 p-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "AI Explanation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: result.reason })
          ] }),
          savedId !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-4 text-right", children: [
            "✓ Saved to history (ID: ",
            savedId.toString(),
            ")"
          ] })
        ]
      }
    )
  ] }) });
}
export {
  AnalyzePage
};
