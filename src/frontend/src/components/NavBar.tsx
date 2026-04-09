import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Clock,
  HelpCircle,
  Home,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Shield,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";

const NAV_LINKS = [
  { to: "/dashboard/analyze", label: "Analyze", icon: BarChart3 },
  { to: "/dashboard/history", label: "History", icon: Clock },
  { to: "/dashboard/about", label: "About", icon: HelpCircle },
  { to: "/dashboard/contact", label: "Contact", icon: Mail },
  { to: "/dashboard/feedback", label: "Feedback", icon: MessageSquare },
];

export function NavBar() {
  const { session, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  const handleLogout = () => {
    logout();
    window.location.href = "/";
  };

  const isActive = (to: string) => pathname === to || pathname.startsWith(to);

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border/60 shadow-elevated"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/dashboard/analyze"
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center glow-primary transition-smooth group-hover:scale-105">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Sentinel <span className="gradient-text">AI</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            data-ocid="desktop-nav"
          >
            {NAV_LINKS.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  isActive(to)
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
          </nav>

          {/* Right: user + logout */}
          <div className="hidden md:flex items-center gap-3">
            {session && (
              <span className="text-sm text-muted-foreground">
                Hi,{" "}
                <span className="text-foreground font-medium">
                  {session.name}
                </span>
              </span>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
              data-ocid="logout-btn"
              type="button"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-smooth"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            data-ocid="mobile-menu-toggle"
            type="button"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border/60 bg-card animate-slideUp"
          data-ocid="mobile-nav"
        >
          <div className="px-4 py-3 space-y-1">
            {NAV_LINKS.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-smooth ${
                  isActive(to)
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
            <div className="pt-2 border-t border-border/40 flex items-center justify-between">
              {session && (
                <span className="text-sm text-muted-foreground">
                  {session.name}
                </span>
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                data-ocid="mobile-logout-btn"
                type="button"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export function PublicNavBar() {
  const { isAuthenticated } = useAuth();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-md border-b border-border/40"
      data-ocid="public-navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center glow-primary transition-smooth group-hover:scale-105">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Sentinel <span className="gradient-text">AI</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard/analyze"
                className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105"
                data-ocid="go-to-dashboard-btn"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
                  data-ocid="login-link"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-semibold glow-primary transition-smooth hover:scale-105"
                  data-ocid="signup-link"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export function HomeNavLink() {
  return (
    <Link
      to="/"
      className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-smooth"
      data-ocid="home-nav-link"
    >
      <Home className="w-4 h-4" />
      Home
    </Link>
  );
}
