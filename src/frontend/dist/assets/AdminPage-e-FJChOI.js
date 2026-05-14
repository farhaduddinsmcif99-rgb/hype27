import { g as createLucideIcon, u as useAuth, a as useActor, c as useQueryClient, r as reactExports, m as useQuery, j as jsxRuntimeExports, p as Users, H as HypeCard, d as cn, e as HypeButton, f as createActor } from "./index-pvanx5OB.js";
import { S as ShieldAlert, B as Badge, A as AlertDialog, a as AlertDialogContent, b as AlertDialogHeader, c as AlertDialogTitle, d as AlertDialogDescription, e as AlertDialogFooter, f as AlertDialogCancel, g as AlertDialogAction } from "./badge-BlUaWOiS.js";
import { S as Skeleton } from "./skeleton-nZWk_V5L.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CZu1eayn.js";
import { u as useMutation } from "./useMutation-Cdfpv4Bh.js";
import { T as Trash2 } from "./trash-2-GVe6LhFP.js";
import "./index-BCwxa_Ny.js";
import "./index-62taF5dL.js";
import "./index-ByukN1Rx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m4.9 4.9 14.2 14.2", key: "1m5liu" }]
];
const Ban = createLucideIcon("ban", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const FileWarning = createLucideIcon("file-warning", __iconNode);
function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
  isPending
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialog, { open, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    AlertDialogContent,
    {
      "data-ocid": "admin.dialog",
      className: "glass border-white/10 bg-card/90 backdrop-blur-xl",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogHeader, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogTitle, { className: "text-foreground", children: title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(AlertDialogDescription, { className: "text-muted-foreground", children: description })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(AlertDialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            AlertDialogCancel,
            {
              "data-ocid": "admin.cancel_button",
              onClick: onCancel,
              className: "glass border-white/10 text-foreground hover:bg-white/10",
              children: "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            AlertDialogAction,
            {
              "data-ocid": "admin.confirm_button",
              onClick: onConfirm,
              disabled: isPending,
              className: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
              children: [
                isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" }) : null,
                confirmLabel
              ]
            }
          )
        ] })
      ]
    }
  ) });
}
function StatCard({
  icon: Icon,
  label,
  value,
  accent
}) {
  const accentClass = {
    electric: "text-primary",
    purple: "text-secondary",
    danger: "text-destructive"
  }[accent];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(HypeCard, { padding: "lg", className: "flex items-center gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "w-12 h-12 rounded-xl flex items-center justify-center bg-white/5",
          accentClass
        ),
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-6 h-6" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground", children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: label })
    ] })
  ] });
}
function ReportedPostCard({
  post,
  index,
  onRemove,
  onBan
}) {
  const isRemoved = post.isRemoved;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    HypeCard,
    {
      className: cn(
        "transition-all duration-500",
        isRemoved && "opacity-40 pointer-events-none"
      ),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": `admin.reported_post.item.${index}`,
            className: "flex items-start justify-between gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: post.authorPrincipal.toText().slice(0, 2).toUpperCase() }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono truncate max-w-[180px]", children: [
                  post.authorPrincipal.toText().slice(0, 20),
                  "…"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "destructive", className: "shrink-0 text-xs", children: [
                String(post.reportCount),
                " reports"
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-sm text-foreground leading-relaxed line-clamp-4", children: post.text || /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "italic text-muted-foreground", children: "[image-only post]" }) }),
        isRemoved && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center gap-2 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-green-500" }),
          "Post removed"
        ] }),
        !isRemoved && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2 flex-wrap", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            HypeButton,
            {
              variant: "danger",
              size: "sm",
              "data-ocid": `admin.remove_post_button.${index}`,
              onClick: () => onRemove(post.id),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" }),
                "Remove Post"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            HypeButton,
            {
              variant: "danger",
              size: "sm",
              "data-ocid": `admin.ban_author_button.${index}`,
              onClick: () => onBan(post.authorPrincipal),
              className: "bg-destructive/70 hover:bg-destructive/90",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "w-3.5 h-3.5" }),
                "Ban Author"
              ]
            }
          )
        ] })
      ]
    }
  );
}
function PostCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(HypeCard, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-8 h-8 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-40" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 ml-auto rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-3 h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mt-1 h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-28 rounded-lg" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-24 rounded-lg" })
    ] })
  ] });
}
function AdminPage() {
  const { isLoading: isAuthLoading } = useAuth();
  const { actor: rawActor, isFetching: isActorFetching } = useActor(createActor);
  const queryClient = useQueryClient();
  const [pendingRemove, setPendingRemove] = reactExports.useState(null);
  const [pendingBan, setPendingBan] = reactExports.useState(null);
  const [removedIds, setRemovedIds] = reactExports.useState(/* @__PURE__ */ new Set());
  const { data: isAdmin, isLoading: isAdminLoading } = useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!rawActor) return false;
      return rawActor.isCallerAdmin();
    },
    enabled: !!rawActor && !isActorFetching,
    staleTime: 6e4
  });
  const { data: reportedPosts = [], isLoading: isPostsLoading } = useQuery({
    queryKey: ["reportedPosts"],
    queryFn: async () => {
      if (!rawActor) return [];
      return rawActor.getReportedPosts();
    },
    enabled: !!rawActor && !isActorFetching && isAdmin === true,
    staleTime: 3e4,
    refetchInterval: 3e4
  });
  const removePostMutation = useMutation({
    mutationFn: async (postId) => {
      if (!rawActor) throw new Error("Actor unavailable");
      await rawActor.removePost(postId);
    },
    onSuccess: (_data, postId) => {
      setRemovedIds((prev) => new Set(prev).add(String(postId)));
      setPendingRemove(null);
      queryClient.invalidateQueries({ queryKey: ["reportedPosts"] });
    }
  });
  const banUserMutation = useMutation({
    mutationFn: async (principal) => {
      if (!rawActor) throw new Error("Actor unavailable");
      await rawActor.banUser(principal);
    },
    onSuccess: () => {
      setPendingBan(null);
      queryClient.invalidateQueries({ queryKey: ["reportedPosts"] });
    }
  });
  const isPageLoading = isAuthLoading || isActorFetching || isAdminLoading;
  if (isPageLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.loading_state",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Checking admin access…" })
        ]
      }
    );
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "admin.error_state",
        className: "flex flex-col items-center justify-center min-h-[60vh] gap-6 px-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-10 h-10 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground mb-2", children: "Access Denied" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-sm", children: "You need admin privileges to view this dashboard." })
          ] })
        ]
      }
    );
  }
  const totalReported = reportedPosts.length;
  const totalRemoved = reportedPosts.filter(
    (p) => p.isRemoved || removedIds.has(String(p.id))
  ).length;
  const enrichedPosts = reportedPosts.map((p) => ({
    ...p,
    isRemoved: p.isRemoved || removedIds.has(String(p.id))
  }));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "admin.page",
      className: "max-w-3xl mx-auto px-4 py-8 space-y-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-destructive/15 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShieldAlert, { className: "w-5 h-5 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground", children: "Admin Dashboard" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Content moderation & user management" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "admin.stats.section", className: "grid grid-cols-2 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: FileWarning,
              label: "Reported Posts",
              value: totalReported,
              accent: "danger"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            StatCard,
            {
              icon: CircleCheck,
              label: "Posts Removed",
              value: totalRemoved,
              accent: "electric"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "reported", "data-ocid": "admin.tabs", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "glass border border-white/10 bg-white/5 w-full", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "reported",
                "data-ocid": "admin.reported_tab",
                className: "flex-1 data-[state=active]:bg-white/10 data-[state=active]:text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileWarning, { className: "w-4 h-4 mr-2" }),
                  "Reported Posts"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "banned",
                "data-ocid": "admin.banned_tab",
                className: "flex-1 data-[state=active]:bg-white/10 data-[state=active]:text-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-4 h-4 mr-2" }),
                  "Banned Users"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "reported", className: "mt-6", children: isPostsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.posts.loading_state", className: "space-y-3", children: Array.from({ length: 4 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            /* @__PURE__ */ jsxRuntimeExports.jsx(PostCardSkeleton, {}, i)
          )) }) : enrichedPosts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.posts.empty_state",
              className: "text-center py-16 text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(FileWarning, { className: "w-12 h-12 mx-auto mb-4 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "No reported posts" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "The community is behaving — for now." })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "admin.posts.list", className: "space-y-3", children: enrichedPosts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            ReportedPostCard,
            {
              post,
              index: i + 1,
              onRemove: (postId) => setPendingRemove(postId),
              onBan: (authorPrincipal) => setPendingBan(authorPrincipal)
            },
            String(post.id)
          )) }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "banned", className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": "admin.banned.empty_state",
              className: "text-center py-16 text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Ban, { className: "w-12 h-12 mx-auto mb-4 opacity-30" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: "Banned users list" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mt-1", children: "Ban users via the Reported Posts tab." })
              ]
            }
          ) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmDialog,
          {
            open: pendingRemove !== null,
            title: "Remove this post?",
            description: "This will permanently remove the post from the platform. This action cannot be undone.",
            confirmLabel: "Remove Post",
            isPending: removePostMutation.isPending,
            onConfirm: () => {
              if (pendingRemove !== null) removePostMutation.mutate(pendingRemove);
            },
            onCancel: () => setPendingRemove(null)
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ConfirmDialog,
          {
            open: pendingBan !== null,
            title: "Ban this user?",
            description: "The user will lose access to posting, commenting, and all interactive features. You can unban them later.",
            confirmLabel: "Ban User",
            isPending: banUserMutation.isPending,
            onConfirm: () => {
              if (pendingBan !== null) banUserMutation.mutate(pendingBan);
            },
            onCancel: () => setPendingBan(null)
          }
        )
      ]
    }
  );
}
export {
  AdminPage as default
};
