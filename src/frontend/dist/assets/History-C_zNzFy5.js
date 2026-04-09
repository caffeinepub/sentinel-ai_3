import { r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CeKBUt69.js";
import { c as useHistory, d as useDeleteReview, e as useClearHistory, L as LoaderCircle, C as Classification, b as CircleX, T as TriangleAlert, S as Sentiment } from "./useBackend-Dh-UW7tf.js";
import { D as DashboardLayout, b as Clock, C as CircleCheckBig } from "./Layout-BCnIKFfa.js";
import { c as createLucideIcon, m as motion } from "./proxy-AGpwkiCo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
];
const Trash2 = createLucideIcon("trash-2", __iconNode);
function classificationBadge(c) {
  if (c === Classification.Real)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 text-xs font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3" }),
      "Real"
    ] });
  if (c === Classification.Fake)
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-semibold", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "w-3 h-3" }),
      "Fake"
    ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-400 text-xs font-semibold", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "w-3 h-3" }),
    "Suspicious"
  ] });
}
function sentimentBadge(s) {
  if (s === Sentiment.Positive)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs", children: "Positive" });
  if (s === Sentiment.Negative)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 text-xs", children: "Negative" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "px-2 py-0.5 rounded-full bg-muted/50 text-muted-foreground text-xs", children: "Neutral" });
}
function confidenceColor(c) {
  if (c === Classification.Real) return "bg-emerald-500";
  if (c === Classification.Fake) return "bg-red-500";
  return "bg-amber-500";
}
function HistoryCard({
  entry,
  onDelete
}) {
  const [deleting, setDeleting] = reactExports.useState(false);
  const date = new Date(Number(entry.timestamp) / 1e6);
  const confidence = Number(entry.result.confidence);
  const handleDelete = async () => {
    setDeleting(true);
    onDelete(entry.id);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, scale: 0.97 },
      className: "rounded-xl border border-border/60 bg-card p-5 card-hover",
      "data-ocid": "history-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
            classificationBadge(entry.result.classification),
            sentimentBadge(entry.result.sentiment)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleDelete,
              disabled: deleting,
              className: "p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth flex-shrink-0 disabled:opacity-40",
              "aria-label": "Delete review",
              "data-ocid": "delete-review-btn",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground mb-3 line-clamp-2 leading-relaxed", children: entry.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Confidence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              confidence,
              "%"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted/40 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full ${confidenceColor(entry.result.classification)} rounded-full`,
              style: { width: `${confidence}%` }
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic mb-2 line-clamp-1", children: entry.result.reason }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
          date.toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          })
        ] })
      ]
    }
  );
}
function HistoryPage() {
  const { data: history, isLoading } = useHistory();
  const deleteReview = useDeleteReview();
  const clearHistory = useClearHistory();
  const [clearing, setClearing] = reactExports.useState(false);
  const handleDelete = (id) => {
    deleteReview.mutate(id);
  };
  const handleClear = async () => {
    setClearing(true);
    clearHistory.mutate(void 0, { onSettled: () => setClearing(false) });
  };
  const sorted = history ? [...history].sort((a, b) => Number(b.timestamp) - Number(a.timestamp)) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-start justify-between flex-wrap gap-4 mb-8",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: "History" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "All your analyzed reviews in one place." })
          ] }),
          sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleClear,
              disabled: clearing || clearHistory.isPending,
              className: "flex items-center gap-2 px-4 py-2 rounded-xl border border-destructive/30 bg-destructive/5 text-destructive text-sm font-medium hover:bg-destructive/15 transition-smooth disabled:opacity-50",
              "data-ocid": "clear-history-btn",
              children: [
                clearing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-4 h-4" }),
                "Clear all"
              ]
            }
          )
        ]
      }
    ),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex items-center justify-center py-24",
        "data-ocid": "history-loading",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-8 h-8 animate-spin text-primary" })
      }
    ),
    !isLoading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center py-24 text-center",
        "data-ocid": "history-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-12 h-12 text-muted-foreground/40 mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-xl text-foreground mb-2", children: "No history yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "Analyze your first review and it'll appear here." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/dashboard/analyze",
              className: "px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105",
              "data-ocid": "history-cta",
              children: "Analyze a review"
            }
          )
        ]
      }
    ),
    !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 gap-4", "data-ocid": "history-list", children: sorted.map((entry) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      HistoryCard,
      {
        entry,
        onDelete: handleDelete
      },
      entry.id.toString()
    )) })
  ] }) });
}
export {
  HistoryPage
};
