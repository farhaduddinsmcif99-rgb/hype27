import { g as createLucideIcon, a as useActor, c as useQueryClient, b as useNavigate, m as useQuery, j as jsxRuntimeExports, B as Bell, e as HypeButton, H as HypeCard, o as HypeAvatar, d as cn, M as MessageCircle, f as createActor } from "./index-pvanx5OB.js";
import { S as Skeleton } from "./skeleton-nZWk_V5L.js";
import { u as useMutation } from "./useMutation-Cdfpv4Bh.js";
import { H as Heart } from "./index-UQIqFumr.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-BnIgSvnz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
var NotificationType = /* @__PURE__ */ ((NotificationType2) => {
  NotificationType2["commented"] = "commented";
  NotificationType2["liked"] = "liked";
  NotificationType2["followed"] = "followed";
  return NotificationType2;
})(NotificationType || {});
function relativeTime(ts) {
  const ms = Number(ts / 1000000n);
  return formatDistanceToNow(new Date(ms), { addSuffix: true });
}
function getNotifMeta(notif, actorUsername) {
  switch (notif.notificationType) {
    case NotificationType.liked:
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-4 h-4 text-pink-400", "aria-hidden": true }),
        text: `${actorUsername} liked your post`,
        href: "/feed"
      };
    case NotificationType.commented:
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4 text-primary", "aria-hidden": true }),
        text: `${actorUsername} commented on your post`,
        href: "/feed"
      };
    case NotificationType.followed:
      return {
        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 text-secondary", "aria-hidden": true }),
        text: `${actorUsername} followed you`,
        href: `/profile/${notif.actorPrincipal.toText()}`
      };
  }
}
function NotificationSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-2 h-2 rounded-full flex-shrink-0 mt-2" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-10 h-10 rounded-full flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/4" })
    ] })
  ] });
}
function NotificationRow({
  notif,
  index,
  onClickNavigate
}) {
  const principalText = notif.actorPrincipal.toText();
  const shortPrincipal = principalText.length > 12 ? `${principalText.slice(0, 5)}…${principalText.slice(-4)}` : principalText;
  const { icon, text, href } = getNotifMeta(notif, `@${shortPrincipal}`);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    HypeCard,
    {
      padding: "none",
      onClick: () => onClickNavigate(notif, href),
      className: cn(
        "px-4 py-3 flex items-start gap-3 group transition-smooth",
        !notif.isRead ? "bg-primary/10 border-primary/25 hover:bg-primary/15" : "hover:bg-white/10"
      ),
      "data-ocid": `notifications.item.${index}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-shrink-0 flex items-center pt-3", children: !notif.isRead ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: "block w-2 h-2 rounded-full bg-primary glow-electric-sm",
            "aria-label": "Unread"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block w-2 h-2" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(HypeAvatar, { name: shortPrincipal, size: "md", ring: !notif.isRead }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "p",
            {
              className: cn(
                "flex items-center gap-1.5 text-sm flex-wrap",
                !notif.isRead ? "text-foreground font-medium" : "text-muted-foreground"
              ),
              children: [
                icon,
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: text })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: relativeTime(notif.createdAt) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            className: "flex-shrink-0 w-4 h-4 self-center text-muted-foreground opacity-0 group-hover:opacity-60 transition-fast",
            viewBox: "0 0 16 16",
            fill: "none",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("title", { children: "chevron right" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "path",
                {
                  d: "M6 12l4-4-4-4",
                  stroke: "currentColor",
                  strokeWidth: "1.5",
                  strokeLinecap: "round",
                  strokeLinejoin: "round"
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function NotificationsPage() {
  const { actor, isFetching: isActorFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { data: notifications, isLoading } = useQuery({
    queryKey: ["notifications"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getNotifications();
      return [...result].sort((a, b) => Number(b.createdAt - a.createdAt));
    },
    enabled: !!actor && !isActorFetching,
    staleTime: 3e4,
    refetchInterval: 3e4
  });
  const markAllRead = useMutation({
    mutationFn: async (ids) => {
      if (!actor) return;
      await actor.markNotificationsRead(ids);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] })
  });
  const markOneRead = useMutation({
    mutationFn: async (id) => {
      if (!actor) return;
      await actor.markNotificationsRead([id]);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["notifications"] })
  });
  const items = notifications ?? [];
  const unreadIds = items.filter((n) => !n.isRead).map((n) => n.id);
  const hasUnread = unreadIds.length > 0;
  function handleNotifClick(notif, href) {
    if (!notif.isRead) markOneRead.mutate(notif.id);
    void navigate({ to: href });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "notifications.page", className: "max-w-2xl mx-auto px-4 py-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Notifications" }),
        hasUnread && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            "data-ocid": "notifications.unread_badge",
            className: "px-2 py-0.5 text-xs font-semibold rounded-full bg-primary/20 text-primary border border-primary/30",
            children: unreadIds.length
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        HypeButton,
        {
          "data-ocid": "notifications.mark_all_read_button",
          variant: "secondary",
          size: "sm",
          disabled: !hasUnread || markAllRead.isPending,
          isLoading: markAllRead.isPending,
          onClick: () => markAllRead.mutate(unreadIds),
          children: "Mark all as read"
        }
      )
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "notifications.loading_state", className: "space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(NotificationSkeleton, {}, i)) }),
    !isLoading && items.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "notifications.empty_state",
        className: "glass rounded-xl p-12 flex flex-col items-center gap-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-8 h-8 text-primary/50" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold text-lg", children: "No notifications yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "When someone follows, likes, or comments — you’ll see it here." })
          ] })
        ]
      }
    ),
    !isLoading && items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "notifications.list", className: "space-y-2", children: items.map((notif, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      NotificationRow,
      {
        notif,
        index: index + 1,
        onClickNavigate: handleNotifClick
      },
      notif.id.toString()
    )) })
  ] });
}
export {
  NotificationsPage as default
};
