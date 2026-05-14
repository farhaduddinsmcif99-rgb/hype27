import { createActor } from "@/backend";
import { HypeButton } from "@/components/HypeButton";
import { HypeCard } from "@/components/HypeCard";
// OnboardingPage.tsx — first-time profile setup with username check + photo upload
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Camera, User, Zap } from "lucide-react";
import { useCallback, useRef, useState } from "react";

export default function OnboardingPage() {
  const { isAuthenticated, isLoading } = useAuth();
  const { actor } = useActor(createActor);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [usernameStatus, setUsernameStatus] = useState<
    "idle" | "checking" | "available" | "taken"
  >("idle");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const checkTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (!isLoading && !isAuthenticated) {
    navigate({ to: "/login" });
    return null;
  }

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const url = URL.createObjectURL(file);
    setAvatarPreview(url);
  }

  function handleUsernameChange(e: React.ChangeEvent<HTMLInputElement>) {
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

      let profileBlob: Uint8Array | null = null;
      if (avatarFile) {
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((pct) =>
          setUploadProgress(pct),
        );
        // Pass as ExternalBlob bytes — backend expects Uint8Array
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

  const initials = username ? username[0]?.toUpperCase() : "?";

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      {/* Ambient glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] rounded-full bg-primary/15 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[300px] h-[300px] rounded-full bg-secondary/10 blur-[80px] pointer-events-none" />

      <div className="w-full max-w-sm">
        <HypeCard padding="lg">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center glow-electric">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-xl font-display font-bold text-foreground">
                Hype<span className="text-primary">27</span>
              </div>
              <div className="text-xs text-muted-foreground">
                Create your profile
              </div>
            </div>
          </div>

          {/* Avatar upload */}
          <div className="flex justify-center mb-6">
            <button
              type="button"
              data-ocid="onboarding.avatar_upload_button"
              onClick={() => fileInputRef.current?.click()}
              className="relative group"
              aria-label="Upload profile photo"
            >
              <div className="w-20 h-20 rounded-full overflow-hidden ring-2 ring-primary/60 ring-offset-2 ring-offset-background transition-smooth group-hover:ring-primary">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/80 to-secondary/80 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">
                      {initials}
                    </span>
                  </div>
                )}
              </div>
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <Camera className="w-3 h-3 text-white" />
              </div>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
              data-ocid="onboarding.avatar_input"
            />
          </div>

          <div className="space-y-4">
            {/* Username */}
            <div>
              <label
                className="block text-sm font-medium text-foreground mb-1"
                htmlFor="username"
              >
                Username <span className="text-destructive">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  @
                </span>
                <input
                  id="username"
                  data-ocid="onboarding.username_input"
                  className={cn(
                    "w-full pl-7 pr-8 py-2 bg-white/5 border rounded-xl text-foreground text-sm",
                    "placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth",
                    usernameStatus === "taken"
                      ? "border-destructive"
                      : "border-white/10",
                    usernameStatus === "available" ? "border-green-500/60" : "",
                  )}
                  placeholder="yourhandle"
                  value={username}
                  onChange={handleUsernameChange}
                  maxLength={32}
                />
                {usernameStatus === "checking" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-muted-foreground border-t-transparent rounded-full animate-spin" />
                )}
                {usernameStatus === "available" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-xs">
                    ✓
                  </span>
                )}
                {usernameStatus === "taken" && (
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-destructive text-xs">
                    ✗
                  </span>
                )}
              </div>
              {usernameStatus === "taken" && (
                <p className="text-xs text-destructive mt-1">
                  Username is already taken
                </p>
              )}
              {usernameStatus === "available" && (
                <p className="text-xs text-green-500 mt-1">
                  Username is available!
                </p>
              )}
            </div>

            {/* Bio */}
            <div>
              <label
                className="block text-sm font-medium text-foreground mb-1"
                htmlFor="bio"
              >
                Bio
              </label>
              <textarea
                id="bio"
                data-ocid="onboarding.bio_textarea"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth resize-none"
                placeholder="Tell the world about yourself..."
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                maxLength={160}
              />
              <p className="text-xs text-muted-foreground text-right mt-0.5">
                {bio.length}/160
              </p>
            </div>

            {/* Upload progress */}
            {saving && uploadProgress > 0 && uploadProgress < 100 && (
              <div className="w-full bg-white/10 rounded-full h-1.5 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            )}

            {error && (
              <p
                data-ocid="onboarding.error_state"
                className="text-sm text-destructive"
              >
                {error}
              </p>
            )}

            <HypeButton
              variant="primary"
              size="lg"
              onClick={handleSave}
              isLoading={saving}
              data-ocid="onboarding.submit_button"
              disabled={usernameStatus === "taken" || username.length < 3}
              className="w-full"
            >
              <User className="w-4 h-4" />
              Join Hype27
            </HypeButton>
          </div>
        </HypeCard>
      </div>
    </div>
  );
}
