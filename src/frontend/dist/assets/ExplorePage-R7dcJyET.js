import { g as createLucideIcon, u as useAuth, b as useNavigate, r as reactExports, j as jsxRuntimeExports, d as cn, p as Users, H as HypeCard, o as HypeAvatar, M as MessageCircle, e as HypeButton } from "./index-pvanx5OB.js";
import { S as Skeleton } from "./skeleton-nZWk_V5L.js";
import { T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-CZu1eayn.js";
import { H as Heart } from "./index-UQIqFumr.js";
import "./index-BCwxa_Ny.js";
import "./index-ByukN1Rx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m2 9 3-3 3 3", key: "1ltn5i" }],
  ["path", { d: "M13 18H7a2 2 0 0 1-2-2V6", key: "1r6tfw" }],
  ["path", { d: "m22 15-3 3-3-3", key: "4rnwn2" }],
  ["path", { d: "M11 6h6a2 2 0 0 1 2 2v10", key: "2f72bc" }]
];
const Repeat2 = createLucideIcon("repeat-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44",
      key: "k4qptu"
    }
  ],
  ["path", { d: "m13.56 11.747 4.332-.924", key: "19l80z" }],
  ["path", { d: "m16 21-3.105-6.21", key: "7oh9d" }],
  [
    "path",
    {
      d: "M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z",
      key: "m7xp4m"
    }
  ],
  ["path", { d: "m6.158 8.633 1.114 4.456", key: "74o979" }],
  ["path", { d: "m8 21 3.105-6.21", key: "1fvxut" }],
  ["circle", { cx: "12", cy: "13", r: "2", key: "1c1ljs" }]
];
const Telescope = createLucideIcon("telescope", __iconNode);
function PostSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-10 h-10 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-28" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-6 pt-1", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12" })
    ] })
  ] });
}
function UserSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 flex items-center gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-12 h-12 rounded-full flex-shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3.5 w-32" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-48" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-20 rounded-lg" })
  ] });
}
function EmptyState({ query }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "explore.empty_state",
      className: "flex flex-col items-center justify-center py-20 text-center gap-4",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full glass flex items-center justify-center text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Telescope, { className: "w-7 h-7" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-foreground font-semibold text-lg", children: [
          "No results for “",
          query,
          "”"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs", children: "Try different keywords or check the spelling." })
      ]
    }
  );
}
function timeAgo(ts) {
  const diff = Date.now() - Number(ts / 1000000n);
  const s = Math.floor(diff / 1e3);
  if (s < 60) return `${s}s ago`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
function PostCard({ post, index }) {
  const authorId = post.authorPrincipal.toText();
  const shortId = authorId.slice(0, 8);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(HypeCard, { className: "group", "data-ocid": `explore.post.item.${index + 1}`, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(HypeAvatar, { size: "md", name: shortId, ring: true }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground truncate", children: [
          "@",
          shortId
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs flex-shrink-0", children: [
          "· ",
          timeAgo(post.createdAt)
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/90 leading-relaxed line-clamp-4", children: post.text }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mt-3 text-muted-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex items-center gap-1.5 text-xs hover:text-primary transition-smooth",
            "aria-label": "Like post",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: post.likedBy.length })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            className: "flex items-center gap-1.5 text-xs hover:text-secondary transition-smooth",
            "aria-label": "Comments",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: Number(post.commentCount) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            className: "flex items-center gap-1.5 text-xs hover:text-accent transition-smooth",
            "aria-label": "Repost",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Repeat2, { className: "w-3.5 h-3.5" })
          }
        )
      ] })
    ] })
  ] }) });
}
function UserCard({
  user,
  index,
  onNavigate,
  actor
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    HypeCard,
    {
      onClick: () => onNavigate(user.principal.toText()),
      className: "group cursor-pointer",
      "data-ocid": `explore.user.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(HypeAvatar, { size: "lg", name: user.username, ring: true }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-semibold text-sm text-foreground truncate", children: [
            "@",
            user.username
          ] }),
          user.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mt-0.5", children: user.bio })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          HypeButton,
          {
            variant: "secondary",
            size: "sm",
            "data-ocid": `explore.user.follow_button.${index + 1}`,
            onClick: async (e) => {
              e.stopPropagation();
              if (!actor) return;
              await actor.followUser(user.principal);
            },
            children: "Follow"
          }
        )
      ] })
    }
  );
}
function ExplorePage() {
  const { actor } = useAuth();
  const navigate = useNavigate();
  const [query, setQuery] = reactExports.useState("");
  const [activeTab, setActiveTab] = reactExports.useState("posts");
  const [recentPosts, setRecentPosts] = reactExports.useState([]);
  const [searchPosts, setSearchPosts] = reactExports.useState([]);
  const [searchUsers, setSearchUsers] = reactExports.useState([]);
  const [loadingRecent, setLoadingRecent] = reactExports.useState(true);
  const [loadingSearch, setLoadingSearch] = reactExports.useState(false);
  const debounceRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!actor) return;
    setLoadingRecent(true);
    actor.getRecentPosts(20n).then((posts) => setRecentPosts(posts)).catch(() => setRecentPosts([])).finally(() => setLoadingRecent(false));
  }, [actor]);
  const runSearch = reactExports.useCallback(
    (kw) => {
      if (!actor || kw.trim().length < 2) {
        setSearchPosts([]);
        setSearchUsers([]);
        return;
      }
      setLoadingSearch(true);
      Promise.all([actor.searchPosts(kw), actor.searchUsers(kw)]).then(([posts, users]) => {
        setSearchPosts(posts);
        setSearchUsers(users);
      }).catch(() => {
        setSearchPosts([]);
        setSearchUsers([]);
      }).finally(() => setLoadingSearch(false));
    },
    [actor]
  );
  reactExports.useEffect(() => {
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
  const handleNavigateToProfile = (principal) => {
    navigate({ to: "/profile/$principal", params: { principal } });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "explore.page",
      className: "max-w-2xl mx-auto px-4 py-6 space-y-5",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Telescope, { className: "w-5 h-5 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: "Explore" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              "data-ocid": "explore.search_input",
              type: "text",
              value: query,
              onChange: (e) => setQuery(e.target.value),
              placeholder: "Search posts, people, hashtags…",
              className: cn(
                "w-full pl-10 pr-4 py-3 rounded-xl text-sm transition-smooth",
                "glass border border-white/10 text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus:ring-2 focus:ring-primary/60 focus:border-primary/40"
              ),
              "aria-label": "Search Hype27"
            }
          ),
          query && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => setQuery(""),
              className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth",
              "aria-label": "Clear search",
              children: "✕"
            }
          )
        ] }),
        !isSearching && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-widest mb-3", children: "Recent Posts" }),
          loadingRecent ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, {}, i)) }) : recentPosts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              "data-ocid": "explore.recent.empty_state",
              className: "glass rounded-xl p-10 text-center text-muted-foreground text-sm",
              children: "No posts yet. Be the first to hype something!"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: recentPosts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { post, index: i }, String(post.id))) })
        ] }),
        isSearching && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Tabs,
          {
            value: activeTab,
            onValueChange: (v) => setActiveTab(v),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                TabsList,
                {
                  className: "w-full glass rounded-xl p-1 h-auto grid grid-cols-2 gap-1",
                  "data-ocid": "explore.tabs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      TabsTrigger,
                      {
                        value: "posts",
                        "data-ocid": "explore.posts.tab",
                        className: "flex items-center gap-1.5 rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground py-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "w-3.5 h-3.5" }),
                          "Posts",
                          !loadingSearch && searchPosts.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-xs opacity-70", children: [
                            "(",
                            searchPosts.length,
                            ")"
                          ] })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      TabsTrigger,
                      {
                        value: "users",
                        "data-ocid": "explore.users.tab",
                        className: "flex items-center gap-1.5 rounded-lg data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground py-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-3.5 h-3.5" }),
                          "Users",
                          !loadingSearch && searchUsers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-xs opacity-70", children: [
                            "(",
                            searchUsers.length,
                            ")"
                          ] })
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "posts", className: "mt-4", children: loadingSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "data-ocid": "explore.posts.loading_state",
                  className: "space-y-3",
                  children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostSkeleton, {}, i))
                }
              ) : searchPosts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { query }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: searchPosts.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { post, index: i }, String(post.id))) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "users", className: "mt-4", children: loadingSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "data-ocid": "explore.users.loading_state",
                  className: "space-y-3",
                  children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(UserSkeleton, {}, i))
                }
              ) : searchUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { query }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: searchUsers.map((user, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                UserCard,
                {
                  user,
                  index: i,
                  onNavigate: handleNavigateToProfile,
                  actor
                },
                user.principal.toText()
              )) }) })
            ]
          }
        )
      ]
    }
  );
}
export {
  ExplorePage as default
};
