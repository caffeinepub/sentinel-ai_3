import { RouterProvider, createRouter } from "@tanstack/react-router";
import {
  Outlet,
  createRootRoute,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { AuthContext, useAuthProvider } from "./hooks/useAuth";

// Lazy page imports
const HomePage = lazy(() =>
  import("./pages/Home").then((m) => ({ default: m.HomePage })),
);
const LoginPage = lazy(() =>
  import("./pages/Login").then((m) => ({ default: m.LoginPage })),
);
const SignupPage = lazy(() =>
  import("./pages/Signup").then((m) => ({ default: m.SignupPage })),
);
const AnalyzePage = lazy(() =>
  import("./pages/Analyze").then((m) => ({ default: m.AnalyzePage })),
);
const HistoryPage = lazy(() =>
  import("./pages/History").then((m) => ({ default: m.HistoryPage })),
);
const AboutPage = lazy(() =>
  import("./pages/About").then((m) => ({ default: m.AboutPage })),
);
const ContactPage = lazy(() =>
  import("./pages/Contact").then((m) => ({ default: m.ContactPage })),
);
const FeedbackPage = lazy(() =>
  import("./pages/Feedback").then((m) => ({ default: m.FeedbackPage })),
);

function getSession() {
  try {
    const raw = localStorage.getItem("sentinel_session");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        </div>
      }
    >
      <Outlet />
    </Suspense>
  ),
});

// Public routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  beforeLoad: () => {
    const session = getSession();
    if (session) throw redirect({ to: "/dashboard/analyze" });
  },
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: () => {
    const session = getSession();
    if (session) throw redirect({ to: "/dashboard/analyze" });
  },
  component: LoginPage,
});

const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  beforeLoad: () => {
    const session = getSession();
    if (session) throw redirect({ to: "/dashboard/analyze" });
  },
  component: SignupPage,
});

// Dashboard parent route (auth guard)
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  beforeLoad: () => {
    const session = getSession();
    if (!session) throw redirect({ to: "/login" });
  },
  component: () => <Outlet />,
});

const dashboardIndexRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/dashboard/analyze" });
  },
  component: () => null,
});

const analyzeRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/analyze",
  component: AnalyzePage,
});

const historyRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/history",
  component: HistoryPage,
});

const aboutRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/about",
  component: AboutPage,
});

const contactRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/contact",
  component: ContactPage,
});

const feedbackRoute = createRoute({
  getParentRoute: () => dashboardRoute,
  path: "/feedback",
  component: FeedbackPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  loginRoute,
  signupRoute,
  dashboardRoute.addChildren([
    dashboardIndexRoute,
    analyzeRoute,
    historyRoute,
    aboutRoute,
    contactRoute,
    feedbackRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const auth = useAuthProvider();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}
