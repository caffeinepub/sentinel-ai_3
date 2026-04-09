import { r as reactExports, j as jsxRuntimeExports } from "./index-CeKBUt69.js";
import { D as DashboardLayout, C as CircleCheckBig } from "./Layout-BCnIKFfa.js";
import { c as createLucideIcon, m as motion } from "./proxy-AGpwkiCo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function FeedbackPage() {
  const [rating, setRating] = reactExports.useState(0);
  const [hoverRating, setHoverRating] = reactExports.useState(0);
  const [feedback, setFeedback] = reactExports.useState("");
  const [state, setState] = reactExports.useState("idle");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return;
    setState("submitting");
    await new Promise((r) => setTimeout(r, 700));
    setState("success");
  };
  const ratingLabels = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(DashboardLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-xl mx-auto px-4 sm:px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-2", children: "Share Feedback" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8", children: "Help us improve Sentinel AI. Your feedback is reviewed by our team." })
        ]
      }
    ),
    state === "success" ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        className: "rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-10 text-center",
        "data-ocid": "feedback-success",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-12 h-12 text-emerald-400 mx-auto mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-2xl text-foreground mb-2", children: "Thank you!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground mb-2", children: [
            "You rated us ",
            ratingLabels[rating],
            " (",
            rating,
            "/5 stars)."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Your feedback helps us build a better product." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => {
                setState("idle");
                setRating(0);
                setFeedback("");
              },
              className: "mt-6 px-6 py-2.5 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105",
              children: "Submit another"
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.1 },
        className: "rounded-2xl border border-border/60 bg-card p-8",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-4", children: "How would you rate Sentinel AI?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "flex items-center gap-2",
                "data-ocid": "feedback-stars",
                children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setRating(star),
                    onMouseEnter: () => setHoverRating(star),
                    onMouseLeave: () => setHoverRating(0),
                    className: "transition-smooth hover:scale-110 focus:outline-none",
                    "aria-label": `Rate ${star} stars`,
                    "data-ocid": `star-${star}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: `w-9 h-9 transition-smooth ${star <= (hoverRating || rating) ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40"}`
                      }
                    )
                  },
                  star
                ))
              }
            ),
            (hoverRating || rating) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary mt-2 font-medium", children: ratingLabels[hoverRating || rating] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "label",
              {
                htmlFor: "feedback-text",
                className: "block text-sm font-medium text-foreground mb-1.5",
                children: [
                  "Tell us more",
                  " ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "feedback-text",
                rows: 4,
                value: feedback,
                onChange: (e) => setFeedback(e.target.value),
                className: "w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth resize-none",
                placeholder: "What do you like? What can we improve?",
                "data-ocid": "feedback-text"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "submit",
              disabled: rating === 0 || state === "submitting",
              className: "w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm glow-primary transition-smooth hover:scale-[1.02] disabled:opacity-50 disabled:scale-100",
              "data-ocid": "feedback-submit",
              children: state === "submitting" ? "Submitting…" : "Submit feedback"
            }
          ),
          rating === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center -mt-4", children: "Please select a star rating to submit" })
        ] })
      }
    )
  ] }) });
}
export {
  FeedbackPage
};
