import { u as useAuth, a as useNavigate, r as reactExports, j as jsxRuntimeExports, L as Link } from "./index-CeKBUt69.js";
import { m as motion, S as Shield } from "./proxy-AGpwkiCo.js";
function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = reactExports.useState("");
  const [password, setPassword] = reactExports.useState("");
  const [error, setError] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    await new Promise((r) => setTimeout(r, 300));
    const result = login(email, password);
    setLoading(false);
    if (result.success) {
      navigate({ to: "/dashboard/analyze" });
    } else {
      setError(result.error ?? "Login failed.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-40" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute top-0 left-1/3 w-96 h-96 rounded-full opacity-8 blur-3xl",
        style: { background: "var(--gradient-primary)" }
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "relative w-full max-w-md",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "inline-flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl gradient-primary flex items-center justify-center glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "w-5 h-5 text-primary-foreground" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display font-bold text-xl text-foreground", children: [
                "Sentinel ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-text", children: "AI" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground mt-6 mb-2", children: "Welcome back" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Sign in to your account to continue" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border/60 bg-card p-8 shadow-elevated", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "email",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: "Email address"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "email",
                    type: "email",
                    required: true,
                    autoComplete: "email",
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    className: "w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth",
                    placeholder: "you@example.com",
                    "data-ocid": "login-email"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "password",
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: "Password"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    id: "password",
                    type: "password",
                    required: true,
                    autoComplete: "current-password",
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    className: "w-full px-4 py-2.5 rounded-lg bg-muted/30 border border-border focus:border-primary focus:ring-1 focus:ring-primary/40 outline-none text-foreground placeholder:text-muted-foreground text-sm transition-smooth",
                    placeholder: "••••••••",
                    "data-ocid": "login-password"
                  }
                )
              ] }),
              error && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  initial: { opacity: 0, y: -4 },
                  animate: { opacity: 1, y: 0 },
                  className: "text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-lg px-4 py-3",
                  "data-ocid": "login-error",
                  children: error
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "submit",
                  disabled: loading,
                  className: "w-full py-3 rounded-xl gradient-primary text-primary-foreground font-semibold text-sm glow-primary transition-smooth hover:scale-[1.02] disabled:opacity-60 disabled:scale-100",
                  "data-ocid": "login-submit",
                  children: loading ? "Signing in…" : "Sign in"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-sm text-muted-foreground mt-6", children: [
              "Don't have an account?",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/signup",
                  className: "text-primary hover:text-primary/80 font-medium transition-smooth",
                  "data-ocid": "login-signup-link",
                  children: "Create one free"
                }
              )
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  LoginPage
};
