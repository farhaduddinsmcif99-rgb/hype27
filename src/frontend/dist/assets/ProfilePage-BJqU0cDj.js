const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-UQIqFumr.js","assets/index-pvanx5OB.js","assets/index-B-tmsQUD.css"])))=>i.map(i=>d[i]);
import { g as createLucideIcon, a as useActor, r as reactExports, E as ExternalBlob, j as jsxRuntimeExports, o as HypeAvatar, e as HypeButton, f as createActor, d as cn, m as useQuery, L as Link, _ as __vitePreload, q as useParams, u as useAuth, b as useNavigate, c as useQueryClient, M as MessageCircle } from "./index-pvanx5OB.js";
import { S as Sheet, a as SheetContent, b as SheetHeader, c as SheetTitle, d as SheetFooter, X } from "./sheet-BwdMIqUt.js";
import { C as Camera } from "./camera-Cz9ELpuk.js";
import { R as Root, C as Content, a as Close, T as Title, P as Portal, O as Overlay } from "./index-62taF5dL.js";
import { S as Skeleton } from "./skeleton-nZWk_V5L.js";
import { u as useMutation } from "./useMutation-Cdfpv4Bh.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-BnIgSvnz.js";
import { H as Heart } from "./index-UQIqFumr.js";
import "./index-BCwxa_Ny.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 5h6", key: "1vod17" }],
  ["path", { d: "M19 2v6", key: "4bpg5p" }],
  ["path", { d: "M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5", key: "1ue2ih" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }]
];
const ImagePlus = createLucideIcon("image-plus", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M20 7h-9", key: "3s1dr2" }],
  ["path", { d: "M14 17H5", key: "gfn3mx" }],
  ["circle", { cx: "17", cy: "17", r: "3", key: "18b49y" }],
  ["circle", { cx: "7", cy: "7", r: "3", key: "dfmy0x" }]
];
const Settings2 = createLucideIcon("settings-2", __iconNode);
function EditProfileModal({
  profile,
  onClose,
  onSaved
}) {
  const { actor } = useActor(createActor);
  const [username, setUsername] = reactExports.useState(profile.username);
  const [bio, setBio] = reactExports.useState(profile.bio);
  const [saving, setSaving] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [avatarFile, setAvatarFile] = reactExports.useState(null);
  const [avatarPreview, setAvatarPreview] = reactExports.useState(
    profile.profileImageId ? ExternalBlob.fromBytes(
      profile.profileImageId
    ).getDirectURL() : null
  );
  const [coverFile, setCoverFile] = reactExports.useState(null);
  const [coverPreview, setCoverPreview] = reactExports.useState(
    profile.coverImageId ? ExternalBlob.fromBytes(
      profile.coverImageId
    ).getDirectURL() : null
  );
  const [avatarProgress, setAvatarProgress] = reactExports.useState(0);
  const [coverProgress, setCoverProgress] = reactExports.useState(0);
  const avatarInputRef = reactExports.useRef(null);
  const coverInputRef = reactExports.useRef(null);
  function handleAvatarChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }
  function handleCoverChange(e) {
    var _a;
    const file = (_a = e.target.files) == null ? void 0 : _a[0];
    if (!file) return;
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  }
  async function handleSave() {
    if (!actor) return;
    if (!username.trim() || username.length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    setSaving(true);
    setError("");
    try {
      let profileBytes = profile.profileImageId ? profile.profileImageId : null;
      let coverBytes = profile.coverImageId ? profile.coverImageId : null;
      if (avatarFile) {
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (p) => setAvatarProgress(p)
        );
        profileBytes = await blob.getBytes();
      }
      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (p) => setCoverProgress(p)
        );
        coverBytes = await blob.getBytes();
      }
      await actor.updateProfile(
        username.trim(),
        bio.trim(),
        profileBytes,
        coverBytes
      );
      onSaved();
      onClose();
    } catch {
      setError("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Sheet, { open: true, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    SheetContent,
    {
      side: "right",
      className: "w-full max-w-md bg-card border-border overflow-y-auto",
      "data-ocid": "profile.edit_modal",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(SheetHeader, { className: "mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SheetTitle, { className: "font-display text-lg", children: "Edit Profile" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-2", children: "Cover Image" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "profile.cover_upload_button",
                onClick: () => {
                  var _a;
                  return (_a = coverInputRef.current) == null ? void 0 : _a.click();
                },
                className: "relative w-full h-28 rounded-xl overflow-hidden group cursor-pointer",
                "aria-label": "Upload cover image",
                children: [
                  coverPreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: coverPreview,
                      alt: "Cover preview",
                      className: "w-full h-full object-cover"
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-primary via-secondary/70 to-primary/60" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ImagePlus, { className: "w-6 h-6 text-white" }) })
                ]
              }
            ),
            saving && coverProgress > 0 && coverProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-white/10 rounded-full h-1 mt-1 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-secondary transition-all",
                style: { width: `${coverProgress}%` }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: coverInputRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handleCoverChange,
                "data-ocid": "profile.cover_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground mb-2", children: "Profile Photo" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "profile.avatar_upload_button",
                onClick: () => {
                  var _a;
                  return (_a = avatarInputRef.current) == null ? void 0 : _a.click();
                },
                className: "relative group inline-block",
                "aria-label": "Upload profile photo",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    HypeAvatar,
                    {
                      src: avatarPreview ?? void 0,
                      name: username || "?",
                      size: "xl",
                      ring: true,
                      className: "w-20 h-20"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3 text-white" }) })
                ]
              }
            ),
            saving && avatarProgress > 0 && avatarProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-white/10 rounded-full h-1 mt-2 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-full bg-primary transition-all",
                style: { width: `${avatarProgress}%` }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: avatarInputRef,
                type: "file",
                accept: "image/*",
                className: "hidden",
                onChange: handleAvatarChange,
                "data-ocid": "profile.avatar_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                className: "block text-sm font-medium text-foreground mb-1",
                htmlFor: "edit-username",
                children: "Username"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "@" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  id: "edit-username",
                  "data-ocid": "profile.username_input",
                  className: "w-full pl-7 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth",
                  value: username,
                  onChange: (e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, "")),
                  maxLength: 32
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "label",
              {
                className: "block text-sm font-medium text-foreground mb-1",
                htmlFor: "edit-bio",
                children: "Bio"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "textarea",
              {
                id: "edit-bio",
                "data-ocid": "profile.bio_textarea",
                className: "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth resize-none",
                placeholder: "Tell the world about yourself...",
                rows: 4,
                value: bio,
                onChange: (e) => setBio(e.target.value),
                maxLength: 160
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
              bio.length,
              "/160"
            ] })
          ] }),
          error && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "profile.edit_error_state",
              className: "text-sm text-destructive",
              children: error
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(SheetFooter, { className: "mt-6 flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            HypeButton,
            {
              variant: "primary",
              size: "md",
              onClick: handleSave,
              isLoading: saving,
              "data-ocid": "profile.edit_save_button",
              className: "w-full",
              children: "Save Changes"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            HypeButton,
            {
              variant: "ghost",
              size: "md",
              onClick: onClose,
              "data-ocid": "profile.edit_cancel_button",
              className: "w-full",
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  ) });
}
function Dialog({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Root, { "data-slot": "dialog", ...props });
}
function DialogPortal({
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Portal, { "data-slot": "dialog-portal", ...props });
}
function DialogOverlay({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Overlay,
    {
      "data-slot": "dialog-overlay",
      className: cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
        className
      ),
      ...props
    }
  );
}
function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { "data-slot": "dialog-portal", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Content,
      {
        "data-slot": "dialog-content",
        className: cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          className
        ),
        ...props,
        children: [
          children,
          showCloseButton && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Close,
            {
              "data-slot": "dialog-close",
              className: "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, {}),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
              ]
            }
          )
        ]
      }
    )
  ] });
}
function DialogHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "dialog-header",
      className: cn("flex flex-col gap-2 text-center sm:text-left", className),
      ...props
    }
  );
}
function DialogTitle({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Title,
    {
      "data-slot": "dialog-title",
      className: cn("text-lg leading-none font-semibold", className),
      ...props
    }
  );
}
function FollowListModal({
  principalStr,
  mode,
  onClose
}) {
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const { data: users, isLoading } = useQuery({
    queryKey: [mode, principalStr],
    queryFn: async () => {
      if (!actor) return [];
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-UQIqFumr.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      const target = Principal.fromText(principalStr);
      return mode === "followers" ? actor.getFollowers(target) : actor.getFollowing(target);
    },
    enabled: !!actor && !actorLoading,
    staleTime: 3e4
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: true, onOpenChange: (open) => !open && onClose(), children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "bg-card border-border max-w-sm w-full",
      "data-ocid": `profile.${mode}_modal`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display capitalize", children: mode === "followers" ? "Followers" : "Following" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-1 max-h-80 overflow-y-auto pr-1",
            "data-ocid": `profile.${mode}_list`,
            children: isLoading ? [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 p-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-10 h-10 rounded-full" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-40" })
              ] })
            ] }, i)) : !(users == null ? void 0 : users.length) ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": `profile.${mode}_empty_state`,
                className: "py-8 text-center text-muted-foreground text-sm",
                children: mode === "followers" ? "No followers yet." : "Not following anyone yet."
              }
            ) : users.map((user, idx) => {
              const avatarUrl = user.profileImageId ? ExternalBlob.fromBytes(
                user.profileImageId
              ).getDirectURL() : void 0;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Link,
                {
                  to: "/profile/$principal",
                  params: { principal: user.principal.toText() },
                  onClick: onClose,
                  "data-ocid": `profile.${mode}_item.${idx + 1}`,
                  className: "flex items-center gap-3 p-2 rounded-xl transition-smooth hover:bg-white/10",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(HypeAvatar, { src: avatarUrl, name: user.username, size: "md" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground truncate", children: [
                        "@",
                        user.username
                      ] }),
                      user.bio && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: user.bio })
                    ] })
                  ]
                },
                user.principal.toText()
              );
            })
          }
        )
      ]
    }
  ) });
}
function formatCount(n) {
  const num = Number(n);
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return String(num);
}
function ProfilePage() {
  const { principal: principalStr } = useParams({
    from: "/profile/$principal"
  });
  const { actor, isFetching: actorLoading } = useActor(createActor);
  const { principal: myPrincipal } = useAuth();
  useNavigate();
  const queryClient = useQueryClient();
  const [followModal, setFollowModal] = reactExports.useState(null);
  const [editOpen, setEditOpen] = reactExports.useState(false);
  const isOwnProfile = (myPrincipal == null ? void 0 : myPrincipal.toText()) === principalStr;
  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["profile", principalStr],
    queryFn: async () => {
      if (!actor) return null;
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-UQIqFumr.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      return actor.getProfile(Principal.fromText(principalStr));
    },
    enabled: !!actor && !actorLoading,
    staleTime: 3e4
  });
  const { data: isFollowing, isLoading: followingLoading } = useQuery({
    queryKey: ["isFollowing", principalStr],
    queryFn: async () => {
      if (!actor) return false;
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-UQIqFumr.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      return actor.isFollowing(Principal.fromText(principalStr));
    },
    enabled: !!actor && !actorLoading && !isOwnProfile,
    staleTime: 3e4
  });
  const { data: posts } = useQuery({
    queryKey: ["userPosts", principalStr],
    queryFn: async () => {
      if (!actor) return [];
      const all = await actor.getPosts(BigInt(0), BigInt(100));
      return all.filter(
        (p) => p.authorPrincipal.toText() === principalStr && !p.isDeleted && !p.isRemoved
      );
    },
    enabled: !!actor && !actorLoading,
    staleTime: 3e4
  });
  const followMutation = useMutation({
    mutationFn: async () => {
      if (!actor) return;
      const { Principal } = await __vitePreload(async () => {
        const { Principal: Principal2 } = await import("./index-UQIqFumr.js").then((n) => n.i);
        return { Principal: Principal2 };
      }, true ? __vite__mapDeps([0,1,2]) : void 0);
      const target = Principal.fromText(principalStr);
      if (isFollowing) await actor.unfollowUser(target);
      else await actor.followUser(target);
    },
    onMutate: async () => {
      await queryClient.cancelQueries({
        queryKey: ["isFollowing", principalStr]
      });
      const prev = queryClient.getQueryData([
        "isFollowing",
        principalStr
      ]);
      queryClient.setQueryData(["isFollowing", principalStr], !isFollowing);
      return { prev };
    },
    onError: (_err, _vars, ctx) => {
      queryClient.setQueryData(["isFollowing", principalStr], ctx == null ? void 0 : ctx.prev);
    },
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", principalStr]
      });
      queryClient.invalidateQueries({ queryKey: ["profile", principalStr] });
    }
  });
  const coverUrl = (profile == null ? void 0 : profile.coverImageId) ? ExternalBlob.fromBytes(
    profile.coverImageId
  ).getDirectURL() : null;
  const avatarUrl = (profile == null ? void 0 : profile.profileImageId) ? ExternalBlob.fromBytes(
    profile.profileImageId
  ).getDirectURL() : void 0;
  const loading = profileLoading || actorLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "profile.page", className: "max-w-2xl mx-auto pb-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full h-52 rounded-none md:rounded-b-2xl overflow-hidden", children: [
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-full h-full" }) : coverUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: coverUrl,
          alt: "Cover",
          className: "w-full h-full object-cover"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-primary via-secondary/70 to-primary/60" }),
      isOwnProfile && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "profile.edit_button",
          onClick: () => setEditOpen(true),
          className: "absolute top-3 right-3 glass px-3 py-1.5 rounded-xl text-xs text-foreground flex items-center gap-1.5 transition-smooth hover:bg-white/15",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "w-3.5 h-3.5" }),
            "Edit Profile"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between -mt-10 mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-20 h-20 rounded-full ring-4 ring-background" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          HypeAvatar,
          {
            src: avatarUrl,
            name: (profile == null ? void 0 : profile.username) ?? "?",
            size: "xl",
            ring: true,
            className: "ring-4 ring-[oklch(var(--primary)/1)] ring-offset-2 ring-offset-background w-20 h-20"
          }
        ) }),
        !isOwnProfile && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-1", children: loading || followingLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-28 h-8 rounded-xl" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          HypeButton,
          {
            "data-ocid": "profile.follow_button",
            variant: isFollowing ? "secondary" : "primary",
            size: "sm",
            isLoading: followMutation.isPending,
            onClick: () => followMutation.mutate(),
            children: isFollowing ? "Unfollow" : "Follow"
          }
        ) })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-64" })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-display font-bold text-foreground", children: (profile == null ? void 0 : profile.username) ?? "Unknown User" }),
        (profile == null ? void 0 : profile.bio) && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5 break-words", children: profile.bio })
      ] }),
      loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48 mb-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 mb-5 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "profile.followers_button",
            className: "hover:underline flex items-center gap-1",
            onClick: () => setFollowModal("followers"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatCount((profile == null ? void 0 : profile.followerCount) ?? BigInt(0)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Followers" })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "profile.following_button",
            className: "hover:underline flex items-center gap-1",
            onClick: () => setFollowModal("following"),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: formatCount((profile == null ? void 0 : profile.followingCount) ?? BigInt(0)) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Following" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border mx-4 mb-5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 space-y-3", "data-ocid": "profile.posts_list", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2", children: "Posts" }),
      loading ? [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass rounded-xl p-4 space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" })
      ] }, i)) : !(posts == null ? void 0 : posts.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "profile.empty_state",
          className: "glass rounded-xl p-10 text-center text-muted-foreground text-sm",
          children: [
            "No posts yet.",
            isOwnProfile && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-primary text-xs", children: "Create your first post from the feed!" })
          ]
        }
      ) : [...posts ?? []].sort((a, b) => Number(b.createdAt - a.createdAt)).map((post, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        PostCard,
        {
          post,
          avatarUrl,
          username: profile == null ? void 0 : profile.username,
          index: idx + 1
        },
        String(post.id)
      ))
    ] }),
    followModal && /* @__PURE__ */ jsxRuntimeExports.jsx(
      FollowListModal,
      {
        principalStr,
        mode: followModal,
        onClose: () => setFollowModal(null)
      }
    ),
    editOpen && profile && /* @__PURE__ */ jsxRuntimeExports.jsx(
      EditProfileModal,
      {
        profile,
        onClose: () => setEditOpen(false),
        onSaved: () => {
          queryClient.invalidateQueries({
            queryKey: ["profile", principalStr]
          });
          queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
        }
      }
    )
  ] });
}
function PostCard({ post, avatarUrl, username, index }) {
  useNavigate();
  const timeAgo = formatDistanceToNow(
    new Date(Number(post.createdAt / BigInt(1e6))),
    { addSuffix: true }
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      "data-ocid": `profile.post.item.${index}`,
      className: "glass rounded-xl p-4 space-y-2 transition-smooth hover:bg-white/10",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(HypeAvatar, { src: avatarUrl, name: username ?? "?", size: "sm" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: username ?? "Unknown" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-auto", children: timeAgo })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: post.text }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { className: "w-3.5 h-3.5" }),
            post.likedBy.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-3.5 h-3.5" }),
            String(post.commentCount)
          ] })
        ] })
      ]
    }
  );
}
export {
  ProfilePage as default
};
