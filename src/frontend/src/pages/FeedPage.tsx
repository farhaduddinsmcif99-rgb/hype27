// Feed page — Twitter/X style post feed

import { createActor } from "@/backend";
import { CreatePostModal } from "@/components/CreatePostModal";
import { HypeButton } from "@/components/HypeButton";
// FeedPage — Twitter/X inspired infinite-scroll feed with polling
import { PostCard } from "@/components/PostCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { useInfinitePosts, useRecentPosts } from "@/hooks/use-feed";
import type { Post } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Plus, RefreshCw, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// -- Skeleton placeholder -------------------------------------------------------

function PostSkeleton() {
  return (
    <div className="glass border border-white/8 rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3.5 w-32" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="flex gap-4 pt-2">
        <Skeleton className="h-7 w-16" />
        <Skeleton className="h-7 w-16" />
      </div>
    </div>
  );
}

// -- FeedPage ------------------------------------------------------------------

export default function FeedPage() {
  const { profile: _profile, principal: _principal } = useAuth();
  const { actor } = useActor(createActor);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    dataUpdatedAt,
  } = useInfinitePosts();

  // Latest posts from polling (to detect new content)
  const { data: recentPosts, dataUpdatedAt: recentUpdatedAt } =
    useRecentPosts(5n);

  const [createOpen, setCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Post | null>(null);
  const [newPostsAvailable, setNewPostsAvailable] = useState(false);
  const [authorNames, setAuthorNames] = useState<Record<string, string>>({});

  // Flatten all pages into a single post array
  const allPosts: Post[] = data?.pages.flat() ?? [];

  // Detect new posts via polling
  const prevDataUpdatedAt = useRef(dataUpdatedAt);
  useEffect(() => {
    if (!recentPosts || recentPosts.length === 0) return;
    if (allPosts.length === 0) return;
    const newestInFeed = allPosts[0]?.createdAt ?? 0n;
    const newestInPoll = recentPosts[0]?.createdAt ?? 0n;
    if (
      newestInPoll > newestInFeed &&
      prevDataUpdatedAt.current !== recentUpdatedAt
    ) {
      setNewPostsAvailable(true);
    }
    prevDataUpdatedAt.current = recentUpdatedAt;
  }, [recentUpdatedAt, recentPosts, allPosts]);

  // Infinite scroll sentinel
  const sentinelRef = useRef<HTMLDivElement>(null);
  const fetchNextRef = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) fetchNextPage();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) fetchNextRef();
      },
      { threshold: 0.1 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [fetchNextRef]);

  // Resolve author usernames for posts
  // biome-ignore lint/correctness/useExhaustiveDependencies: intentional
  useEffect(() => {
    if (!actor || allPosts.length === 0) return;
    const unknownPrincipals = allPosts
      .map((p) => p.authorPrincipal.toText())
      .filter((pt) => !authorNames[pt]);
    const unique = [...new Set(unknownPrincipals)];
    if (unique.length === 0) return;

    Promise.all(
      unique.map((pt) =>
        actor
          .getProfile(
            allPosts.find((p) => p.authorPrincipal.toText() === pt)!
              .authorPrincipal,
          )
          .then((prof) => ({ pt, username: prof?.username ?? pt.slice(0, 8) }))
          .catch(() => ({ pt, username: pt.slice(0, 8) })),
      ),
    ).then((results) => {
      setAuthorNames((prev) => {
        const next = { ...prev };
        for (const r of results) next[r.pt] = r.username;
        return next;
      });
    });
    // intentionally omit authorNames from deps to avoid infinite loop
  }, [actor, allPosts.length]);

  function handleLoadNew() {
    setNewPostsAvailable(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.location.reload();
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-display font-bold text-foreground flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            Your Feed
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Staying up to date · updates every 30s
          </p>
        </div>
        <HypeButton
          variant="primary"
          size="sm"
          onClick={() => {
            setEditTarget(null);
            setCreateOpen(true);
          }}
          data-ocid="feed.create_post_button"
          className="hidden md:flex"
        >
          <Plus className="w-4 h-4" />
          Create Post
        </HypeButton>
      </div>

      {/* New posts banner */}
      <AnimatePresence>
        {newPostsAvailable && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mb-4"
          >
            <button
              type="button"
              onClick={handleLoadNew}
              data-ocid="feed.new_posts_banner"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-primary/15 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/25 transition-smooth glow-electric-sm"
            >
              <RefreshCw className="w-4 h-4" />
              New posts available — tap to refresh
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading skeletons */}
      {isLoading && (
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholder
            <PostSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Feed posts */}
      {!isLoading && allPosts.length > 0 && (
        <div className="space-y-4">
          {allPosts.map((post, i) => (
            <motion.div
              key={post.id.toString()}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: Math.min(i * 0.04, 0.3) }}
            >
              <PostCard
                post={post}
                index={i + 1}
                authorUsername={authorNames[post.authorPrincipal.toText()]}
                onEdit={(p) => {
                  setEditTarget(p);
                  setCreateOpen(true);
                }}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && allPosts.length === 0 && (
        <div
          className="flex flex-col items-center justify-center py-20 gap-4 text-center"
          data-ocid="feed.empty_state"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 flex items-center justify-center glow-electric">
            <Zap className="w-7 h-7 text-primary" />
          </div>
          <div>
            <p className="text-foreground font-semibold text-lg">
              Nothing here yet
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              Be the first to post something! Hit the + button.
            </p>
          </div>
          <HypeButton
            variant="primary"
            onClick={() => {
              setEditTarget(null);
              setCreateOpen(true);
            }}
            data-ocid="feed.empty_create_button"
          >
            <Plus className="w-4 h-4" />
            Create first post
          </HypeButton>
        </div>
      )}

      {/* Infinite scroll sentinel */}
      <div ref={sentinelRef} className="py-2" />

      {/* Loading more indicator */}
      {isFetchingNextPage && (
        <div className="flex justify-center py-4">
          <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {/* End of feed */}
      {!hasNextPage && allPosts.length > 0 && !isFetchingNextPage && (
        <p className="text-center text-xs text-muted-foreground py-6">
          You're all caught up ✨
        </p>
      )}

      {/* Floating create post FAB — mobile only */}
      <button
        type="button"
        onClick={() => {
          setEditTarget(null);
          setCreateOpen(true);
        }}
        data-ocid="feed.fab_create_button"
        aria-label="Create post"
        className="md:hidden fixed bottom-20 right-4 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-secondary text-white flex items-center justify-center glow-electric shadow-xl hover:scale-105 transition-smooth"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Create / Edit modal */}
      <CreatePostModal
        open={createOpen}
        onClose={() => {
          setCreateOpen(false);
          setEditTarget(null);
        }}
        editPost={editTarget}
      />
    </div>
  );
}
