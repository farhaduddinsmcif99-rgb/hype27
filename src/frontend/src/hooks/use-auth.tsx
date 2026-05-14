// Authentication hook wrapping Internet Identity + backend actor
import { createActor } from "@/backend";
import type { UserProfile } from "@/types";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";

export function useAuth() {
  const { identity, login, clear, loginStatus } = useInternetIdentity();
  const { actor, isFetching: isActorFetching } = useActor(createActor);

  const isAuthenticated = loginStatus === "success" && !!identity;
  const isLoading = loginStatus === "logging-in" || isActorFetching;

  const principal = identity?.getPrincipal();

  // Fetch caller profile to determine if user has completed onboarding
  const { data: profile, isLoading: isProfileLoading } =
    useQuery<UserProfile | null>({
      queryKey: ["callerProfile", principal?.toText()],
      queryFn: async () => {
        if (!actor) return null;
        return actor.getCallerUserProfile();
      },
      enabled: !!actor && !isActorFetching && isAuthenticated,
      staleTime: 30_000,
    });

  const isOnboarded = profile?.isOnboarded ?? false;

  return {
    isAuthenticated,
    isLoading: isLoading || isProfileLoading,
    login,
    logout: clear,
    principal,
    actor,
    profile,
    isOnboarded,
  };
}
