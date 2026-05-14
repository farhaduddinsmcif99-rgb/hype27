// Redirects to /login if not authenticated, to /onboarding if not onboarded
// For requireAdmin=true, redirects to /feed if caller is not admin
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Navigate } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
}

export function ProtectedRoute({
  children,
  requireAdmin,
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, isOnboarded, actor } = useAuth();

  // Only run admin check when requireAdmin is true and user is authenticated
  const { data: isAdmin, isLoading: isAdminLoading } = useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!requireAdmin && !!actor && isAuthenticated,
    staleTime: 60_000,
  });

  if (isLoading || (requireAdmin && isAdminLoading && isAuthenticated)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (!isOnboarded) {
    return <Navigate to="/onboarding" />;
  }

  if (requireAdmin && isAdmin === false) {
    return <Navigate to="/feed" />;
  }

  return <>{children}</>;
}
