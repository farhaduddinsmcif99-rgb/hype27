import type { backendInterface } from "@/backend";
import { HypeAvatar } from "@/components/HypeAvatar";
import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import type { Post, UserSummary } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  FileText,
  Heart,
  MessageCircle,
  Repeat2,
  Search,
  Telescope,
  Users,
} from "lucide-react";
// Explore page — search bar, posts/users tabs, recent feed default view
import { useCallback, useEffect, useRef, useState } from "react";

// ── Skeleton rows ──────────────────────────────────────────────────────────
function PostSkeleton() {
  return (
    <div className="glass rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="space-y-1.5">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-3 w-20" />
        </div>
      </div>
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="flex gap-6 pt-1">
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-12" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  );
}

function UserSkeleton() {
  return (
    <div className="glass rounded-xl p-4 flex items-center gap-3">
      <Skeleton className="w-12 h-12 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-1.5">
        <Skeleton className="h-3.5 w-32" />
        <Skeleton className="h-3 w-48" />
      </div>
      <Skeleton className="h-8 w-20 rounded-lg" />
    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────────────────
function EmptyState({ query }: { query: string }) {
  return (
    <div
      data-ocid="explore.empty_state"
      className="flex flex-col items-center justify-center py-20 text-center gap-4"
    >
      <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-muted-foreground">
        <Telescope className="w-7 h-7" />
      </div>
      <p className="text-foreground font-semibold text-lg">
        No results for &ldquo;{query}&rdquo;
      </p>
      <p className="text-muted-foreground text-sm max-w-xs">
        Try different keywords or check the spelling.
      </p>
    </div>
  );
}

// ── Timestamp helper ───────────────────────────────────────────────────────
function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts / 1_000_000n);
  const s = Math.floor(diff / 1000);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}

// ── Post card ─────────────────────────────────────────────────────────────
function PostCard({ post, index }: { post: Post; index: number }) {
  const authorId = post.authorPrincipal.toText();
  const shortId = authorId.slice(0, 8);

  return (
    <HypeCard className="group" data-ocid={`explore.post.item.${index + 1}`}>
      <div className="flex items-start gap-3">
        <HypeAvatar size="md" name={shortId} ring />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm text-foreground truncate">
              @{shortId}
            </span>
            <span className="text-muted-foreground text-xs flex-shrink-0">
              · {timeAgo(post.createdAt)}
            </span>
          </div>
          <p className="text-sm text-foreground/90 leading-relaxed line-clamp-4">
            {post.text}
          </p>
          {/* Actions */}
          <div className="flex items-center gap-6 mt-3 text-muted-foreground">
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs hover:text-primary transition-smooth"
              aria-label="Like post"
            >
              <Heart className="w-3.5 h-3.5" />
              <span>{post.likedBy.length}</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs hover:text-secondary transition-smooth"
              aria-label="Comments"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{Number(post.commentCount)}</span>
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 text-xs hover:text-accent transition-smooth"
              aria-label="Repost"
            >
              <Repeat2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </HypeCard>
  );
}

// ── User card ─────────────────────────────────────────────────────────────
function UserCard({
  user,
  index,
  onNavigate,
  actor,
}: {
  user: UserSummary;
  index: number;
  onNavigate: (p: string) => void;
  actor: backendInterface | null;
}) {
  return (
    <HypeCard
      onClick={() => onNavigate(user.principal.toText())}
      className="group cursor-pointer"
      data-ocid={`explore.user.item.${index + 1}`}
    >
      <div className="flex items-center gap-3">
        <HypeAvatar size="lg" name={user.username} ring />
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground truncate">
            @{user.username}
          </p>
          {user.bio && (
            <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">
              {user.bio}
            </p>
          )}
        </div>
        <HypeButton
          variant="secondary"
          size="sm"
          data-ocid={`explore.user.follow_button.${index + 1}`}
          onClick={async (e) => {
            e.stopPropagation();
            if (!actor) return;
            await actor.followUser(user.principal);
          }}
        >
          Follow
        </HypeButton>
      </div>
    </HypeCard>
  );
}

// ── Main page ─────────────────────────────────────────────────────────────
export default function ExplorePage() {
  const { actor } = useAuth();
  const navigate = useNavigate();

  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"posts" | "users">("posts");

  const [recentPosts, setRecentPosts] = useState<Post[]>([]);
  const [searchPosts, setSearchPosts] = useState<Post[]>([]);
  const [searchUsers, setSearchUsers] = useState<UserSummary[]>([]);

  const [loadingRecent, setLoadingRecent] = useState(true);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Fetch recent posts on mount
  useEffect(() => {
    if (!actor) return;
    setLoadingRecent(true);
    actor
      .getRecentPosts(20n)
      .then((posts) => setRecentPosts(posts))
      .catch(() => setRecentPosts([]))
      .finally(() => setLoadingRecent(false));
  }, [actor]);

  // Debounced search
  const runSearch = useCallback(
    (kw: string) => {
      if (!actor || kw.trim().length < 2) {
        setSearchPosts([]);
        setSearchUsers([]);
        return;
      }
      setLoadingSearch(true);
      Promise.all([actor.searchPosts(kw), actor.searchUsers(kw)])
        .then(([posts, users]) => {
          setSearchPosts(posts);
          setSearchUsers(users);
        })
        .catch(() => {
          setSearchPosts([]);
          setSearchUsers([]);
        })
        .finally(() => setLoadingSearch(false));
    },
    [actor],
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (!query.trim()) {
      setSearchPosts([]);
      setSearchUsers([]);
      setLoadingSearch(false);
      return;
    }
    setLoadingSearch(true);
    debounceRef.current = setTimeout(() => runSearch(query.trim()), 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query, runSearch]);

  const isSearching = query.trim().length >= 2;

  const handleNavigateToProfile = (principal: string) => {
    navigate({ to: "/profile/$principal", params: { principal } });
  };

  return (
    <div
      data-ocid="explore.page"
      className="max-w-2xl mx-auto px-4 py-6 space-y-5"
    >
      {/* Header */}
      <div className="flex items-center gap-3">
        <Telescope className="w-5 h-5 text-primary" />
        <h1 className="text-xl font-display font-bold text-foreground">
          Explore
        </h1>
      </div>

      {/* Search bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <input
          data-ocid="explore.search_input"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts, people, hashtags…"
          className={cn(
            "w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-smooth",
            "glass border border-white/10 text-foreground placeholder:text-muted-foreground",
            "focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/40",
          )}
          aria-label="Search Hype27"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* ── No search: recent posts ─────────────────────────────────── */}
      {!isSearching && (
        <section>
          <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest mb-3">
            Recent Posts
          </p>
          {loadingRecent ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((i) => (
                <PostSkeleton key={i} />
              ))}
            </div>
          ) : recentPosts.length === 0 ? (
            <div
              data-ocid="explore.recent.empty_state"
              className="glass rounded-xl p-10 text-center text-muted-foreground text-sm"
            >
              No posts yet. Be the first to hype something!
            </div>
          ) : (
            <div className="space-y-3">
              {recentPosts.map((post, i) => (
                <PostCard key={String(post.id)} post={post} index={i} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── Search results ──────────────────────────────────────────── */}
      {isSearching && (
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as "posts" | "users")}
        >
          <TabsList
            className="w-full glass rounded-xl p-1 h-auto grid grid-cols-2 gap-1"
            data-ocid="explore.tabs"
          >
            <TabsTrigger
              value="posts"
              data-ocid="explore.posts.tab"
              className="flex items-center gap-1.5 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2"
            >
              <FileText className="w-3.5 h-3.5" />
              Posts
              {!loadingSearch && searchPosts.length > 0 && (
                <span className="ml-1 text-xs opacity-70">
                  ({searchPosts.length})
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger
              value="users"
              data-ocid="explore.users.tab"
              className="flex items-center gap-1.5 rounded-lg data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground py-2"
            >
              <Users className="w-3.5 h-3.5" />
              Users
              {!loadingSearch && searchUsers.length > 0 && (
                <span className="ml-1 text-xs opacity-70">
                  ({searchUsers.length})
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Posts tab */}
          <TabsContent value="posts" className="mt-4">
            {loadingSearch ? (
              <div
                data-ocid="explore.posts.loading_state"
                className="space-y-3"
              >
                {[1, 2, 3].map((i) => (
                  <PostSkeleton key={i} />
                ))}
              </div>
            ) : searchPosts.length === 0 ? (
              <EmptyState query={query} />
            ) : (
              <div className="space-y-3">
                {searchPosts.map((post, i) => (
                  <PostCard key={String(post.id)} post={post} index={i} />
                ))}
              </div>
            )}
          </TabsContent>

          {/* Users tab */}
          <TabsContent value="users" className="mt-4">
            {loadingSearch ? (
              <div
                data-ocid="explore.users.loading_state"
                className="space-y-3"
              >
                {[1, 2, 3].map((i) => (
                  <UserSkeleton key={i} />
                ))}
              </div>
            ) : searchUsers.length === 0 ? (
              <EmptyState query={query} />
            ) : (
              <div className="space-y-3">
                {searchUsers.map((user, i) => (
                  <UserCard
                    key={user.principal.toText()}
                    user={user}
                    index={i}
                    onNavigate={handleNavigateToProfile}
                    actor={actor}
                  />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
