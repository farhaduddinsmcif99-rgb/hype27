import { createActor } from "@/backend";
import { HypeAvatar } from "@/components/HypeAvatar";
// FollowListModal.tsx — modal showing list of followers or following
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserSummary } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";

interface FollowListModalProps {
  principalStr: string;
  mode: "followers" | "following";
  onClose: () => void;
}

export default function FollowListModal({
  principalStr,
  mode,
  onClose,
}: FollowListModalProps) {
  const { actor, isFetching: actorLoading } = useActor(createActor);

  const { data: users, isLoading } = useQuery<UserSummary[]>({
    queryKey: [mode, principalStr],
    queryFn: async () => {
      if (!actor) return [];
      const { Principal } = await import("@icp-sdk/core/principal");
      const target = Principal.fromText(principalStr);
      return mode === "followers"
        ? actor.getFollowers(target)
        : actor.getFollowing(target);
    },
    enabled: !!actor && !actorLoading,
    staleTime: 30_000,
  });

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-sm w-full"
        data-ocid={`profile.${mode}_modal`}
      >
        <DialogHeader>
          <DialogTitle className="font-display capitalize">
            {mode === "followers" ? "Followers" : "Following"}
          </DialogTitle>
        </DialogHeader>

        <div
          className="space-y-1 max-h-80 overflow-y-auto pr-1"
          data-ocid={`profile.${mode}_list`}
        >
          {isLoading ? (
            [1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-2">
                <Skeleton className="w-10 h-10 rounded-full" />
                <div className="space-y-1 flex-1">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-3 w-40" />
                </div>
              </div>
            ))
          ) : !users?.length ? (
            <div
              data-ocid={`profile.${mode}_empty_state`}
              className="py-8 text-center text-muted-foreground text-sm"
            >
              {mode === "followers"
                ? "No followers yet."
                : "Not following anyone yet."}
            </div>
          ) : (
            users.map((user, idx) => {
              const avatarUrl = user.profileImageId
                ? ExternalBlob.fromBytes(
                    user.profileImageId as Uint8Array<ArrayBuffer>,
                  ).getDirectURL()
                : undefined;
              return (
                <Link
                  key={user.principal.toText()}
                  to="/profile/$principal"
                  params={{ principal: user.principal.toText() }}
                  onClick={onClose}
                  data-ocid={`profile.${mode}_item.${idx + 1}`}
                  className="flex items-center gap-3 p-2 rounded-xl transition-smooth hover:bg-white/10"
                >
                  <HypeAvatar src={avatarUrl} name={user.username} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-foreground truncate">
                      @{user.username}
                    </p>
                    {user.bio && (
                      <p className="text-xs text-muted-foreground truncate">
                        {user.bio}
                      </p>
                    )}
                  </div>
                </Link>
              );
            })
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
