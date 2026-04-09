import { Navigate, Outlet } from "@tanstack/react-router";
import { useAuth } from "../hooks/useAuth";

interface ProtectedRouteProps {
  redirectTo?: string;
  requireAuth?: boolean;
}

export function ProtectedRoute({
  redirectTo = "/login",
  requireAuth = true,
}: ProtectedRouteProps) {
  const { isAuthenticated } = useAuth();

  if (requireAuth && !isAuthenticated) {
    return <Navigate to={redirectTo} />;
  }

  if (!requireAuth && isAuthenticated) {
    return <Navigate to="/dashboard/analyze" />;
  }

  return <Outlet />;
}
