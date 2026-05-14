import { u as useAuth, a as useActor, b as useNavigate, c as useQueryClient, r as reactExports, j as jsxRuntimeExports, H as HypeCard, Z as Zap, d as cn, e as HypeButton, U as User, E as ExternalBlob, f as createActor } from "./index-pvanx5OB.js";
import { C as Camera } from "./camera-Cz9ELpuk.js";
function OnboardingPage() {
  var _a;
  const { isAuthenticated, isLoading } = useAuth();
  const { actor } = useActor(createActor);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [username, setUsername] = reactExports.useState("");
  const [bio, setBio] = reactExports.useState("");
  const [saving, setSaving] = reactExports.useState(false);
  const [error, setError] = reactExports.useState("");
  const [usernameStatus, setUsernameStatus] = reactExports.useState("idle");
  const [avatarFile, setAvatarFile] = reactExports.useState(null);
  const [avatarPreview, setAvatarPreview] = reactExports.useState(null);
  const [uploadProgress, setUploadProgress] = reactExports.useState(0);
  const fileInputRef = reactExports.useRef(null);
  const checkTimeout = reactExports.useRef(null);
  if (!isLoading && !isAuthenticated) {
    navigate({ to: "/login" });
    return null;
  }
  function handleAvatarChange(e) {
    var _a2;
    const file = (_a2 = e.target.files) == null ? void 0 : _a2[0];
    if (!file) return;
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  }
  function handleUsernameChange(e) {
    const val = e.target.value.replace(/[^a-zA-Z0-9_]/g, "");
    setUsername(val);
    setUsernameStatus("idle");
    setError("");
    if (checkTimeout.current) clearTimeout(checkTimeout.current);
    if (val.length >= 3) {
      setUsernameStatus("checking");
      checkTimeout.current = setTimeout(async () => {
        if (!actor) return;
        try {
          const available = await actor.isUsernameAvailable(val);
          setUsernameStatus(available ? "available" : "taken");
        } catch {
          setUsernameStatus("idle");
        }
      }, 500);
    }
  }
  async function handleSave() {
    if (!actor) return;
    if (!username.trim() || username.length < 3) {
      setError("Username must be at least 3 characters");
      return;
    }
    if (usernameStatus === "taken") {
      setError("Username is taken, try another");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const available = await actor.isUsernameAvailable(username.trim());
      if (!available) {
        setError("Username is taken, try another");
        setSaving(false);
        return;
      }
      let profileBlob = null;
      if (avatarFile) {
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress(
          (pct) => setUploadProgress(pct)
        );
        profileBlob = await blob.getBytes();
      }
      await actor.updateProfile(username.trim(), bio.trim(), profileBlob, null);
      await queryClient.invalidateQueries({ queryKey: ["callerProfile"] });
      navigate({ to: "/feed" });
    } catch {
      setError("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }
  const initials = username ? (_a = username[0]) == null ? void 0 : _a.toUpperCase() : "?";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background flex items-center justify-center px-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-primary/15 blur-[100px] pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[80px] pointer-events-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full max-w-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(HypeCard, { padding: "lg", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-electric", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-5 h-5 text-white" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xl font-display font-bold text-foreground", children: [
            "Hype",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "27" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Create your profile" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-center mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "onboarding.avatar_upload_button",
            onClick: () => {
              var _a2;
              return (_a2 = fileInputRef.current) == null ? void 0 : _a2.click();
            },
            className: "relative group",
            "aria-label": "Upload profile photo",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-full overflow-hidden ring-2 ring-primary/60 ring-offset-2 ring-offset-background transition-smooth group-hover:ring-primary", children: avatarPreview ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: avatarPreview,
                  alt: "Avatar preview",
                  className: "w-full h-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full bg-gradient-to-br from-primary/80 to-secondary/80 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-bold text-white", children: initials }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Camera, { className: "w-3 h-3 text-white" }) })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: fileInputRef,
            type: "file",
            accept: "image/*",
            className: "hidden",
            onChange: handleAvatarChange,
            "data-ocid": "onboarding.avatar_input"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "label",
            {
              className: "block text-sm font-medium text-foreground mb-1",
              htmlFor: "username",
              children: [
                "Username ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm", children: "@" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                id: "username",
                "data-ocid": "onboarding.username_input",
                className: cn(
                  "w-full pl-7 pr-8 py-2 bg-white/5 border rounded-xl text-foreground text-sm",
                  "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth",
                  usernameStatus === "taken" ? "border-destructive" : "border-white/10",
                  usernameStatus === "available" ? "border-green-500/60" : ""
                ),
                placeholder: "yourhandle",
                value: username,
                onChange: handleUsernameChange,
                maxLength: 32
              }
            ),
            usernameStatus === "checking" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" }),
            usernameStatus === "available" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-xs", children: "✓" }),
            usernameStatus === "taken" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute right-3 top-1/2 -translate-y-1/2 text-destructive text-xs", children: "✗" })
          ] }),
          usernameStatus === "taken" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-destructive mt-1", children: "Username is already taken" }),
          usernameStatus === "available" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-green-500 mt-1", children: "Username is available!" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              className: "block text-sm font-medium text-foreground mb-1",
              htmlFor: "bio",
              children: "Bio"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "textarea",
            {
              id: "bio",
              "data-ocid": "onboarding.bio_textarea",
              className: "w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth resize-none",
              placeholder: "Tell the world about yourself...",
              rows: 3,
              value: bio,
              onChange: (e) => setBio(e.target.value),
              maxLength: 160
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right mt-0.5", children: [
            bio.length,
            "/160"
          ] })
        ] }),
        saving && uploadProgress > 0 && uploadProgress < 100 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full bg-white/10 rounded-full h-1.5 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "h-full bg-primary transition-all",
            style: { width: `${uploadProgress}%` }
          }
        ) }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            "data-ocid": "onboarding.error_state",
            className: "text-sm text-destructive",
            children: error
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          HypeButton,
          {
            variant: "primary",
            size: "lg",
            onClick: handleSave,
            isLoading: saving,
            "data-ocid": "onboarding.submit_button",
            disabled: usernameStatus === "taken" || username.length < 3,
            className: "w-full",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4" }),
              "Join Hype27"
            ]
          }
        )
      ] })
    ] }) })
  ] });
}
export {
  OnboardingPage as default
};
