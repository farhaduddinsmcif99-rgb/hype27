// NotificationsPage — lists notification events with unread highlighting, mark-as-read, and navigation
import { createActor } from "@/backend";
import { HypeAvatar } from "@/components/HypeAvatar";
import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import type { NotificationPublic } from "@/types";
import { NotificationType } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { Bell, Heart, MessageCircle, UserPlus } from "lucide-react";

// ── Helpers ──────────────────────────────────────────────────────────────────

function relativeTime(ts: bigint): string {
  const ms = Number(ts / 1_000_000n);
  return formatDistanceToNow(new Date(ms), { addSuffix: true });
}

type NotifMeta = {
  icon: React.ReactNode;
  text: string;
  href: string;
};

function getNotifMeta(
  notif: NotificationPublic,
  actorUsername: string,
): NotifMeta {
  switch (notif.notificationType) {
    case NotificationType.liked:
      return {
        icon: <Heart className="w-4 h-4 text-pink-400" aria-hidden />,
        text: `${actorUsername} liked your post`,
        href: "/feed",
      };
    case NotificationType.commented:
      return {
        icon: <MessageCircle className="w-4 h-4 text-primary" aria-hidden />,
        text: `${actorUsername} commented on your post`,
        href: "/feed",
      };
    case NotificationType.followed:
      return {
        icon: <UserPlus className="w-4 h-4 text-secondary" aria-hidden />,
        text: `${actorUsername} followed you`,
        href: `/profile/${notif.actorPrincipal.toText()}`,
      };
  }
}

// ── Skeleton row ─────────────────────────────────────────────────────────────

function NotificationSkeleton() {
  return (
    <div className="glass rounded-xl p-4 flex items-start gap-3">
      <Skeleton className="w-2 h-2 rounded-full flex-shrink-0 mt-2" />
      <Skeleton className="w-10 h-10 rounded-full flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/4" />
      </div>
    </div>
  );
}

// ── Notification row ───────────────────────────────────────────────────────────

interface NotificationRowProps {
  notif: NotificationPublic;
  index: number;
  onClickNavigate: (notif: NotificationPublic, href: string) => void;
}

function NotificationRow({
  notif,
  index,
  onClickNavigate,
}: NotificationRowProps) {
  const principalText = notif.actorPrincipal.toText();
  const shortPrincipal =
    principalText.length > 12
      ? `${principalText.slice(0, 5)}…${principalText.slice(-4)}`
      : principalText;

  const { icon, text, href } = getNotifMeta(notif, `@${shortPrincipal}`);

  return (
    <HypeCard
      padding="none"
      onClick={() => onClickNavigate(notif, href)}
      className={cn(
        "px-4 py-3 flex items-start gap-3 group transition-smooth",
        !notif.isRead
          ? "bg-primary/10 border-primary/25 hover:bg-primary/15"
          : "hover:bg-white/10",
      )}
      data-ocid={`notifications.item.${index}`}
    >
      {/* Unread indicator dot */}
      <div className="flex-shrink-0 flex items-center pt-3">
        {!notif.isRead ? (
          <span
            className="block w-2 h-2 rounded-full bg-primary glow-electric-sm"
            aria-label="Unread"
          />
        ) : (
          <span className="block w-2 h-2" />
        )}
      </div>

      {/* Actor avatar */}
      <HypeAvatar name={shortPrincipal} size="md" ring={!notif.isRead} />

      {/* Notification body */}
      <div className="flex-1 min-w-0">
        <p
          className={cn(
            "flex items-center gap-1.5 text-sm flex-wrap",
            !notif.isRead
              ? "text-foreground font-medium"
              : "text-muted-foreground",
          )}
        >
          {icon}
          <span className="truncate">{text}</span>
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {relativeTime(notif.createdAt)}
        </p>
      </div>

      {/* Hover chevron */}
      <svg
        className="flex-shrink-0 w-4 h-4 self-center text-muted-foreground opacity-0 group-hover:opacity-60 transition-fast"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
      >
        <title>chevron right</title>
        <path
          d="M6 12l4-4-4-4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </HypeCard>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────────

export default function NotificationsPage() {
  const { actor, isFetching: isActorFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { data: notifications, isLoading } = useQuery<NotificationPublic[]>({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getNotifications();
      return [...result].sort((a, b) => Number(b.createdAt - a.createdAt));
    },
    enabled: !!actor && !isActorFetching,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });

  const markAllRead = useMutation({
    mutationFn: async (ids: bigint[]) => {
      if (!actor) return;
      await actor.markNotificationsRead(ids);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const markOneRead = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) return;
      await actor.markNotificationsRead([id]);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["notifications"] }),
  });

  const items = notifications ?? [];
  const unreadIds = items.filter((n) => !n.isRead).map((n) => n.id);
  const hasUnread = unreadIds.length > 0;

  function handleNotifClick(notif: NotificationPublic, href: string) {
    if (!notif.isRead) markOneRead.mutate(notif.id);
    // TanStack Router navigate — cast is safe since all hrefs are valid app routes
    void navigate({ to: href as "/feed" });
  }

  return (
    <div data-ocid="notifications.page" className="max-w-2xl mx-auto px-4 py-6">
      {/* Header bar */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Bell className="w-5 h-5 text-primary" />
          <h1 className="text-xl font-display font-bold text-foreground">
            Notifications
          </h1>
          {hasUnread && (
            <span
              data-ocid="notifications.unread_badge"
              className="px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/30"
            >
              {unreadIds.length}
            </span>
          )}
        </div>

        <HypeButton
          data-ocid="notifications.mark_all_read_button"
          variant="secondary"
          size="sm"
          disabled={!hasUnread || markAllRead.isPending}
          isLoading={markAllRead.isPending}
          onClick={() => markAllRead.mutate(unreadIds)}
        >
          Mark all as read
        </HypeButton>
      </div>

      {/* Loading */}
      {isLoading && (
        <div data-ocid="notifications.loading_state" className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <NotificationSkeleton key={i} />
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && items.length === 0 && (
        <div
          data-ocid="notifications.empty_state"
          className="glass rounded-xl p-12 flex flex-col items-center gap-4 text-center"
        >
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Bell className="w-8 h-8 text-primary/50" />
          </div>
          <div>
            <p className="text-foreground font-semibold text-lg">
              No notifications yet
            </p>
            <p className="text-muted-foreground text-sm mt-1">
              When someone follows, likes, or comments — you’ll see it here.
            </p>
          </div>
        </div>
      )}

      {/* Notification list */}
      {!isLoading && items.length > 0 && (
        <div data-ocid="notifications.list" className="space-y-2">
          {items.map((notif, index) => (
            <NotificationRow
              key={notif.id.toString()}
              notif={notif}
              index={index + 1}
              onClickNavigate={handleNotifClick}
            />
          ))}
        </div>
      )}
    </div>
  );
}
