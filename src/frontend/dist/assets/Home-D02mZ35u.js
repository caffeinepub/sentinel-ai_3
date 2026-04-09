import { j as jsxRuntimeExports, L as Link } from "./index-CeKBUt69.js";
import { P as PublicLayout, a as PublicNavBar, C as CircleCheckBig } from "./Layout-BCnIKFfa.js";
import { c as createLucideIcon, m as motion, S as Shield } from "./proxy-AGpwkiCo.js";
import { Z as Zap } from "./zap-Cgtk51U9.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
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
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode);
const STATS = [
  { value: "2M+", label: "Reviews analyzed" },
  { value: "97.3%", label: "Accuracy rate" },
  { value: "Free", label: "To get started" }
];
const FEATURES = [
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "Classify any review as Real, Suspicious, or Fake in under 2 seconds using advanced NLP heuristics."
  },
  {
    icon: Shield,
    title: "Pattern Detection",
    description: "Detects repetitive phrasing, excessive positivity, lack of detail, and spam-like structures."
  },
  {
    icon: Sparkles,
    title: "Sentiment Insights",
    description: "Understand the emotional tone — Positive, Neutral, or Negative — alongside the authenticity score."
  },
  {
    icon: CircleCheckBig,
    title: "Full History",
    description: "All analyzed reviews are saved to your account with timestamps, results, and explanations."
  }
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
    sentiment: "Positive"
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
    sentiment: "Positive"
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
    sentiment: "Positive"
  }
];
function ResultCard({
  example,
  delay
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.5, delay },
      className: `rounded-xl border p-5 ${example.borderClass} ${example.bgClass} card-hover`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-display font-bold text-xl ${example.color}`, children: example.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full", children: example.sentiment })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mb-4 line-clamp-2", children: example.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs text-muted-foreground mb-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Confidence" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${example.color}`, children: example.confidence })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 bg-muted/50 rounded-full overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `h-full ${example.bar} ${example.barWidth} rounded-full`
            }
          ) })
        ] })
      ]
    }
  );
}
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(PublicLayout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(PublicNavBar, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative pt-32 pb-24 px-4 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-60" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl",
          style: { background: "var(--gradient-primary)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute bottom-0 right-1/4 w-80 h-80 rounded-full opacity-8 blur-3xl",
          style: { background: "var(--gradient-accent)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative max-w-4xl mx-auto text-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: -12 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5 },
            className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-8",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-3.5 h-3.5" }),
              "AI-Powered Review Intelligence"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.h1,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.1 },
            className: "font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-foreground leading-tight mb-6",
            children: [
              "Detecting inauthentic",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "content ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "with AI" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.2 },
            className: "text-muted-foreground text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed",
            children: "Sentinel AI uses advanced NLP heuristics to classify reviews as Real, Suspicious, or Fake — giving you confidence scores, sentiment analysis, and detailed explanations."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.3 },
            className: "flex flex-col sm:flex-row items-center justify-center gap-4",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/signup",
                  className: "flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base glow-primary transition-smooth hover:scale-105 animate-pulse-glow",
                  "data-ocid": "hero-cta-analyze",
                  children: [
                    "Analyse a Review Now",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: "#how-it-works",
                  className: "flex items-center gap-2 px-8 py-3.5 rounded-xl border border-border/60 bg-muted/20 text-foreground font-semibold text-base hover:bg-muted/40 transition-smooth",
                  "data-ocid": "hero-cta-how",
                  children: "How it works"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.8, delay: 0.5 },
            className: "flex items-center justify-center gap-8 sm:gap-16 mt-16",
            children: STATS.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-bold text-2xl sm:text-3xl gradient-text", children: stat.value }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs sm:text-sm text-muted-foreground mt-1", children: stat.label })
            ] }, stat.label))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-4", children: "See it in action" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Real examples of what Sentinel AI detects" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-3 gap-6", children: RESULT_EXAMPLES.map((ex, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(ResultCard, { example: ex, delay: i * 0.12 }, ex.label)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "how-it-works", className: "py-20 px-4 bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-5xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 16 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-12",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-4", children: "How it works" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg", children: "Powered by rule-based NLP heuristics — no external APIs" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6", children: FEATURES.map((feature, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "rounded-xl border border-border/60 bg-card p-6 card-hover",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg gradient-primary flex items-center justify-center mb-4 glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(feature.icon, { className: "w-5 h-5 text-primary-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground mb-2", children: feature.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: feature.description })
          ]
        },
        feature.title
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-20 px-4 bg-muted/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once: true },
        className: "rounded-2xl border border-primary/20 bg-primary/5 p-12",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-12 h-12 text-primary mx-auto mb-6 glow-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-3xl sm:text-4xl text-foreground mb-4", children: "Start detecting fake reviews today" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8", children: "Free to use. No credit card required." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/signup",
              className: "inline-flex items-center gap-2 px-8 py-3.5 rounded-xl gradient-primary text-primary-foreground font-semibold text-base glow-primary transition-smooth hover:scale-105",
              "data-ocid": "cta-banner-signup",
              children: [
                "Create free account",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4" })
              ]
            }
          )
        ]
      }
    ) }) })
  ] }) });
}
export {
  HomePage
};
