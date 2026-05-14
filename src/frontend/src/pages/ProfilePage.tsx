import { createActor } from "@/backend";
import EditProfileModal from "@/components/EditProfileModal";
import FollowListModal from "@/components/FollowListModal";
import { HypeAvatar } from "@/components/HypeAvatar";
import { HypeButton } from "@/components/HypeButton";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import type { Post, UserProfile } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { Heart, MessageCircle, Repeat2, Settings2 } from "lucide-react";
// ProfilePage.tsx — Facebook-inspired profile with cover banner + avatar
import { useCallback, useState } from "react";

function formatCount(n: bigint): string {
  const num = Number(n);
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

export default function ProfilePage() {
  const { principal: principalStr } = useParams({
    from: "/profile/$principal",
  });
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const { principal: myPrincipal } = useAuth();
  const _navigate = useNavigate();
  const queryClient = useQueryClient();

  const [followModal, setFollowModal] = useState<
    "followers" | "following" | null
  >(null);
  const [editOpen, setEditOpen] = useState(false);

  const isOwnProfile = myPrincipal?.toText() === principalStr;

  // Load profile
  const { data: profile, isLoading: profileLoading } =
    useQuery<UserProfile | null>({
      queryKey: ["profile", principalStr],
      queryFn: async () => {
        if (!actor) return null;
        const { Principal } = await import("@icp-sdk/core/principal");
        return actor.getProfile(Principal.fromText(principalStr));
      },
      enabled: !!actor && !actorLoading,
      staleTime: 30_000,
    });

  // Check following status
  const { data: isFollowing, isLoading: followingLoading } = useQuery<boolean>({
    queryKey: ["isFollowing", principalStr],
    queryFn: async () => {
      if (!actor) return false;
      const { Principal } = await import("@icp-sdk/core/principal");
      return actor.isFollowing(Principal.fromText(principalStr));
    },
    enabled: !!actor && !actorLoading && !isOwnProfile,
    staleTime: 30_000,
  });

  // Load user's posts
  const { data: posts } = useQuery<Post[]>({
    queryKey: ["userPosts", principalStr],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.getPosts(BigInt(0), BigInt(100));
      return all.filter(
        (p) =>
          p.authorPrincipal.toText() === principalStr &&
          !p.isDeleted &&
          !p.isRemoved,
      );
    },
    enabled: !!actor && !actorLoading,
    staleTime: 30_000,
  });

  // Follow mutation
  const followMutation = useMutation({
    mutationFn: async () => {
      if (!actor) return;
      const { Principal } = await import("@icp-sdk/core/principal");
      const target = Principal.fromText(principalStr);
      if (isFollowing) await actor.unfollowUser(target);
      else await actor.followUser(target);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: ["isFollowing", principalStr],
      });
      const prev = queryClient.getQueryData<boolean>([
        "isFollowing",
        principalStr,
      ]);
      queryClient.setQueryData(["isFollowing", principalStr], !isFollowing);
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      queryClient.setQueryData(["isFollowing", principalStr], ctx?.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", principalStr],
      });
      queryClient.invalidateQueries({ queryKey: ["profile", principalStr] });
    },
  });

  const coverUrl = profile?.coverImageId
    ? ExternalBlob.fromBytes(
        profile.coverImageId as Uint8Array<ArrayBuffer>,
      ).getDirectURL()
    : null;

  const avatarUrl = profile?.profileImageId
    ? ExternalBlob.fromBytes(
        profile.profileImageId as Uint8Array<ArrayBuffer>,
      ).getDirectURL()
    : undefined;

  const loading = profileLoading || actorLoading;

  return (
    <div data-ocid="profile.page" className="max-w-2xl mx-auto pb-12">
      {/* Cover banner */}
      <div className="relative w-full h-52 rounded-none md:rounded-b-2xl overflow-hidden">
        {loading ? (
          <Skeleton className="w-full h-full" />
        ) : coverUrl ? (
          <img
            src={coverUrl}
            alt="Cover"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary via-secondary/70 to-primary/60" />
        )}

        {/* Edit profile button — top right on cover */}
        {isOwnProfile && (
          <button
            type="button"
            data-ocid="profile.edit_button"
            onClick={() => setEditOpen(true)}
            className="absolute top-3 right-3 glass px-3 py-1.5 rounded-xl text-xs text-foreground flex items-center gap-1.5 transition-smooth hover:bg-white/15"
          >
            <Settings2 className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        )}
      </div>

      {/* Avatar + info row */}
      <div className="px-4">
        <div className="flex items-end justify-between -mt-10 mb-3">
          <div className="relative">
            {loading ? (
              <Skeleton className="w-20 h-20 rounded-full ring-4 ring-background" />
            ) : (
              <HypeAvatar
                src={avatarUrl}
                name={profile?.username ?? "?"}
                size="xl"
                ring
                className="ring-4 ring-[oklch(var(--primary)/1)] ring-offset-2 ring-offset-background w-20 h-20"
              />
            )}
          </div>

          {/* Follow/Unfollow button — visible for other profiles */}
          {!isOwnProfile && (
            <div className="mb-1">
              {loading || followingLoading ? (
                <Skeleton className="w-28 h-8 rounded-xl" />
              ) : (
                <HypeButton
                  data-ocid="profile.follow_button"
                  variant={isFollowing ? "secondary" : "primary"}
                  size="sm"
                  isLoading={followMutation.isPending}
                  onClick={() => followMutation.mutate()}
                >
                  {isFollowing ? "Unfollow" : "Follow"}
                </HypeButton>
              )}
            </div>
          )}
        </div>

        {/* Username + bio */}
        {loading ? (
          <div className="space-y-2 mb-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-4 w-64" />
          </div>
        ) : (
          <div className="mb-3">
            <h1 className="text-xl font-display font-bold text-foreground">
              {profile?.username ?? "Unknown User"}
            </h1>
            {profile?.bio && (
              <p className="text-sm text-muted-foreground mt-0.5 break-words">
                {profile.bio}
              </p>
            )}
          </div>
        )}

        {/* Follower / following counts */}
        {loading ? (
          <Skeleton className="h-4 w-48 mb-4" />
        ) : (
          <div className="flex items-center gap-4 mb-5 text-sm">
            <button
              type="button"
              data-ocid="profile.followers_button"
              className="hover:underline flex items-center gap-1"
              onClick={() => setFollowModal("followers")}
            >
              <span className="font-semibold text-foreground">
                {formatCount(profile?.followerCount ?? BigInt(0))}
              </span>
              <span className="text-muted-foreground">Followers</span>
            </button>
            <button
              type="button"
              data-ocid="profile.following_button"
              className="hover:underline flex items-center gap-1"
              onClick={() => setFollowModal("following")}
            >
              <span className="font-semibold text-foreground">
                {formatCount(profile?.followingCount ?? BigInt(0))}
              </span>
              <span className="text-muted-foreground">Following</span>
            </button>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="border-t border-border mx-4 mb-5" />

      {/* Posts */}
      <div className="px-4 space-y-3" data-ocid="profile.posts_list">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Posts
        </h2>
        {loading ? (
          [1, 2, 3].map((i) => (
            <div key={i} className="glass rounded-xl p-4 space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))
        ) : !posts?.length ? (
          <div
            data-ocid="profile.empty_state"
            className="glass rounded-xl p-10 text-center text-muted-foreground text-sm"
          >
            No posts yet.
            {isOwnProfile && (
              <p className="mt-1 text-primary text-xs">
                Create your first post from the feed!
              </p>
            )}
          </div>
        ) : (
          [...(posts ?? [])]
            .sort((a, b) => Number(b.createdAt - a.createdAt))
            .map((post, idx) => (
              <PostCard
                key={String(post.id)}
                post={post}
                avatarUrl={avatarUrl}
                username={profile?.username}
                index={idx + 1}
              />
            ))
        )}
      </div>

      {/* Modals */}
      {followModal && (
        <FollowListModal
          principalStr={principalStr}
          mode={followModal}
          onClose={() => setFollowModal(null)}
        />
      )}
      {editOpen && profile && (
        <EditProfileModal
          profile={profile}
          onClose={() => setEditOpen(false)}
          onSaved={() => {
            queryClient.invalidateQueries({
              queryKey: ["profile", principalStr],
            });
            queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
          }}
        />
      )}
    </div>
  );
}

// Inner post card component
interface PostCardProps {
  post: Post;
  avatarUrl?: string;
  username?: string;
  index: number;
}

function PostCard({ post, avatarUrl, username, index }: PostCardProps) {
  const _navigate = useNavigate();
  const timeAgo = formatDistanceToNow(
    new Date(Number(post.createdAt / BigInt(1_000_000))),
    { addSuffix: true },
  );

  return (
    <article
      data-ocid={`profile.post.item.${index}`}
      className="glass rounded-xl p-4 space-y-2 transition-smooth hover:bg-white/10"
    >
      <div className="flex items-center gap-2 mb-1">
        <HypeAvatar src={avatarUrl} name={username ?? "?"} size="sm" />
        <span className="text-sm font-semibold text-foreground">
          {username ?? "Unknown"}
        </span>
        <span className="text-xs text-muted-foreground ml-auto">{timeAgo}</span>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{post.text}</p>
      <div className="flex items-center gap-4 pt-1 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Heart className="w-3.5 h-3.5" />
          {post.likedBy.length}
        </span>
        <span className="flex items-center gap-1">
          <MessageCircle className="w-3.5 h-3.5" />
          {String(post.commentCount)}
        </span>
      </div>
    </article>
  );
}
