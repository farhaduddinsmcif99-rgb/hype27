import { createActor } from "@/backend";
import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import type { Post } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import type { Principal } from "@icp-sdk/core/principal";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Ban,
  CheckCircle2,
  FileWarning,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";
// AdminPage.tsx — Admin dashboard: reported posts + banned users management
import { useState } from "react";

// ─── Confirmation Dialog ───────────────────────────────────────────────────
interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
  isPending?: boolean;
}

function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
  isPending,
}: ConfirmDialogProps) {
  return (
    <AlertDialog open={open}>
      <AlertDialogContent
        data-ocid="admin.dialog"
        className="glass border-white/10 bg-card/90 backdrop-blur-xl"
      >
        <AlertDialogHeader>
          <AlertDialogTitle className="text-foreground">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            data-ocid="admin.cancel_button"
            onClick={onCancel}
            className="glass border-white/10 text-foreground hover:bg-white/10"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            data-ocid="admin.confirm_button"
            onClick={onConfirm}
            disabled={isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isPending ? (
              <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            ) : null}
            {confirmLabel}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

// ─── Stat Card ─────────────────────────────────────────────────────────────
function StatCard({
  icon: Icon,
  label,
  value,
  accent,
}: {
  icon: React.ElementType;
  label: string;
  value: number | string;
  accent: "electric" | "purple" | "danger";
}) {
  const accentClass = {
    electric: "text-primary",
    purple: "text-secondary",
    danger: "text-destructive",
  }[accent];

  return (
    <HypeCard padding="lg" className="flex items-center gap-4">
      <div
        className={cn(
          "w-12 h-12 rounded-xl flex items-center justify-center bg-white/5",
          accentClass,
        )}
      >
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-sm text-muted-foreground">{label}</p>
      </div>
    </HypeCard>
  );
}

// ─── Reported Post Card ────────────────────────────────────────────────────
function ReportedPostCard({
  post,
  index,
  onRemove,
  onBan,
}: {
  post: Post;
  index: number;
  onRemove: (postId: bigint) => void;
  onBan: (authorPrincipal: Principal) => void;
}) {
  const isRemoved = post.isRemoved;

  return (
    <HypeCard
      className={cn(
        "transition-all duration-500",
        isRemoved && "opacity-40 pointer-events-none",
      )}
    >
      <div
        data-ocid={`admin.reported_post.item.${index}`}
        className="flex items-start justify-between gap-3"
      >
        {/* Author info */}
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
            <span className="text-xs font-bold text-primary">
              {post.authorPrincipal.toText().slice(0, 2).toUpperCase()}
            </span>
          </div>
          <span className="text-xs text-muted-foreground font-mono truncate max-w-[180px]">
            {post.authorPrincipal.toText().slice(0, 20)}…
          </span>
        </div>
        {/* Report badge */}
        <Badge variant="destructive" className="shrink-0 text-xs">
          {String(post.reportCount)} reports
        </Badge>
      </div>

      {/* Post content */}
      <p className="mt-3 text-sm text-foreground leading-relaxed line-clamp-4">
        {post.text || (
          <span className="italic text-muted-foreground">
            [image-only post]
          </span>
        )}
      </p>

      {/* Removed banner */}
      {isRemoved && (
        <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
          <CheckCircle2 className="w-4 h-4 text-green-500" />
          Post removed
        </div>
      )}

      {/* Actions */}
      {!isRemoved && (
        <div className="mt-4 flex gap-2 flex-wrap">
          <HypeButton
            variant="danger"
            size="sm"
            data-ocid={`admin.remove_post_button.${index}`}
            onClick={() => onRemove(post.id)}
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove Post
          </HypeButton>
          <HypeButton
            variant="danger"
            size="sm"
            data-ocid={`admin.ban_author_button.${index}`}
            onClick={() => onBan(post.authorPrincipal)}
            className="bg-destructive/70 hover:bg-destructive/90"
          >
            <Ban className="w-3.5 h-3.5" />
            Ban Author
          </HypeButton>
        </div>
      )}
    </HypeCard>
  );
}

// ─── Loading skeleton ──────────────────────────────────────────────────────
function PostCardSkeleton() {
  return (
    <HypeCard>
      <div className="flex items-center gap-3">
        <Skeleton className="w-8 h-8 rounded-full" />
        <Skeleton className="h-3 w-40" />
        <Skeleton className="h-5 w-16 ml-auto rounded-full" />
      </div>
      <Skeleton className="mt-3 h-4 w-full" />
      <Skeleton className="mt-1 h-4 w-3/4" />
      <div className="mt-4 flex gap-2">
        <Skeleton className="h-7 w-28 rounded-lg" />
        <Skeleton className="h-7 w-24 rounded-lg" />
      </div>
    </HypeCard>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────
export default function AdminPage() {
  const { isLoading: isAuthLoading } = useAuth();
  const { actor: rawActor, isFetching: isActorFetching } =
    useActor(createActor);
  const queryClient = useQueryClient();

  // Pending confirmation dialog state
  const [pendingRemove, setPendingRemove] = useState<bigint | null>(null);
  const [pendingBan, setPendingBan] = useState<Principal | null>(null);

  // Track locally removed post IDs for immediate visual feedback
  const [removedIds, setRemovedIds] = useState<Set<string>>(new Set());

  // ── Admin check ───────────────────────────────────────────────────────
  const { data: isAdmin, isLoading: isAdminLoading } = useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!rawActor) return false;
      return rawActor.isCallerAdmin();
    },
    enabled: !!rawActor && !isActorFetching,
    staleTime: 60_000,
  });

  // ── Reported posts ────────────────────────────────────────────────────
  const { data: reportedPosts = [], isLoading: isPostsLoading } = useQuery<
    Post[]
  >({
    queryKey: ["reportedPosts"],
    queryFn: async () => {
      if (!rawActor) return [];
      return rawActor.getReportedPosts();
    },
    enabled: !!rawActor && !isActorFetching && isAdmin === true,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });

  // ── Remove post mutation ──────────────────────────────────────────────
  const removePostMutation = useMutation({
    mutationFn: async (postId: bigint) => {
      if (!rawActor) throw new Error("Actor unavailable");
      await rawActor.removePost(postId);
    },
    onSuccess: (_data, postId) => {
      setRemovedIds((prev) => new Set(prev).add(String(postId)));
      setPendingRemove(null);
      queryClient.invalidateQueries({ queryKey: ["reportedPosts"] });
    },
  });

  // ── Ban user mutation ─────────────────────────────────────────────────
  const banUserMutation = useMutation({
    mutationFn: async (principal: Principal) => {
      if (!rawActor) throw new Error("Actor unavailable");
      await rawActor.banUser(principal);
    },
    onSuccess: () => {
      setPendingBan(null);
      queryClient.invalidateQueries({ queryKey: ["reportedPosts"] });
    },
  });

  // ── Loading state ─────────────────────────────────────────────────────
  const isPageLoading = isAuthLoading || isActorFetching || isAdminLoading;

  if (isPageLoading) {
    return (
      <div
        data-ocid="admin.loading_state"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-4"
      >
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm">Checking admin access…</p>
      </div>
    );
  }

  // ── Access denied ─────────────────────────────────────────────────────
  if (!isAdmin) {
    return (
      <div
        data-ocid="admin.error_state"
        className="flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 text-center"
      >
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
          <ShieldAlert className="w-10 h-10 text-destructive" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Access Denied
          </h2>
          <p className="text-muted-foreground text-sm max-w-sm">
            You need admin privileges to view this dashboard.
          </p>
        </div>
      </div>
    );
  }

  // ── Compute stats ─────────────────────────────────────────────────────
  const totalReported = reportedPosts.length;
  const totalRemoved = reportedPosts.filter(
    (p) => p.isRemoved || removedIds.has(String(p.id)),
  ).length;

  // Merge local removed state into posts list for instant visual feedback
  const enrichedPosts: Post[] = reportedPosts.map((p) => ({
    ...p,
    isRemoved: p.isRemoved || removedIds.has(String(p.id)),
  }));

  // ── Dashboard ─────────────────────────────────────────────────────────
  return (
    <div
      data-ocid="admin.page"
      className="max-w-3xl mx-auto px-4 py-8 space-y-8"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center">
          <ShieldAlert className="w-5 h-5 text-destructive" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Content moderation &amp; user management
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div data-ocid="admin.stats.section" className="grid grid-cols-2 gap-4">
        <StatCard
          icon={FileWarning}
          label="Reported Posts"
          value={totalReported}
          accent="danger"
        />
        <StatCard
          icon={CheckCircle2}
          label="Posts Removed"
          value={totalRemoved}
          accent="electric"
        />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="reported" data-ocid="admin.tabs">
        <TabsList className="glass border border-white/10 bg-white/5 w-full">
          <TabsTrigger
            value="reported"
            data-ocid="admin.reported_tab"
            className="flex-1 data-[state=active]:bg-white/10 data-[state=active]:text-foreground"
          >
            <FileWarning className="w-4 h-4 mr-2" />
            Reported Posts
          </TabsTrigger>
          <TabsTrigger
            value="banned"
            data-ocid="admin.banned_tab"
            className="flex-1 data-[state=active]:bg-white/10 data-[state=active]:text-foreground"
          >
            <Users className="w-4 h-4 mr-2" />
            Banned Users
          </TabsTrigger>
        </TabsList>

        {/* ── Reported Posts Tab ── */}
        <TabsContent value="reported" className="mt-6">
          {isPostsLoading ? (
            <div data-ocid="admin.posts.loading_state" className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
                <PostCardSkeleton key={i} />
              ))}
            </div>
          ) : enrichedPosts.length === 0 ? (
            <div
              data-ocid="admin.posts.empty_state"
              className="text-center py-16 text-muted-foreground"
            >
              <FileWarning className="w-12 h-12 mx-auto mb-4 opacity-30" />
              <p className="font-medium">No reported posts</p>
              <p className="text-sm mt-1">
                The community is behaving — for now.
              </p>
            </div>
          ) : (
            <div data-ocid="admin.posts.list" className="space-y-3">
              {enrichedPosts.map((post, i) => (
                <ReportedPostCard
                  key={String(post.id)}
                  post={post}
                  index={i + 1}
                  onRemove={(postId) => setPendingRemove(postId)}
                  onBan={(authorPrincipal) => setPendingBan(authorPrincipal)}
                />
              ))}
            </div>
          )}
        </TabsContent>

        {/* ── Banned Users Tab ── */}
        <TabsContent value="banned" className="mt-6">
          <div
            data-ocid="admin.banned.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <Ban className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="font-medium">Banned users list</p>
            <p className="text-sm mt-1">
              Ban users via the Reported Posts tab.
            </p>
          </div>
        </TabsContent>
      </Tabs>

      {/* Remove Post Confirmation */}
      <ConfirmDialog
        open={pendingRemove !== null}
        title="Remove this post?"
        description="This will permanently remove the post from the platform. This action cannot be undone."
        confirmLabel="Remove Post"
        isPending={removePostMutation.isPending}
        onConfirm={() => {
          if (pendingRemove !== null) removePostMutation.mutate(pendingRemove);
        }}
        onCancel={() => setPendingRemove(null)}
      />

      {/* Ban User Confirmation */}
      <ConfirmDialog
        open={pendingBan !== null}
        title="Ban this user?"
        description="The user will lose access to posting, commenting, and all interactive features. You can unban them later."
        confirmLabel="Ban User"
        isPending={banUserMutation.isPending}
        onConfirm={() => {
          if (pendingBan !== null) banUserMutation.mutate(pendingBan);
        }}
        onCancel={() => setPendingBan(null)}
      />
    </div>
  );
}
