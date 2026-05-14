import { createActor } from "@/backend";
import { HypeAvatar } from "@/components/HypeAvatar";
import { HypeButton } from "@/components/HypeButton";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { UserProfile } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { ExternalBlob } from "@caffeineai/object-storage";
import { Camera, ImagePlus } from "lucide-react";
// EditProfileModal.tsx — sheet modal for editing username, bio, profile photo, cover image
import { useRef, useState } from "react";

interface EditProfileModalProps {
  profile: UserProfile;
  onClose: () => void;
  onSaved: () => void;
}

export default function EditProfileModal({
  profile,
  onClose,
  onSaved,
}: EditProfileModalProps) {
  const { actor } = useActor(createActor);

  const [username, setUsername] = useState(profile.username);
  const [bio, setBio] = useState(profile.bio);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Avatar
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    profile.profileImageId
      ? ExternalBlob.fromBytes(
          profile.profileImageId as Uint8Array<ArrayBuffer>,
        ).getDirectURL()
      : null,
  );

  // Cover
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState<string | null>(
    profile.coverImageId
      ? ExternalBlob.fromBytes(
          profile.coverImageId as Uint8Array<ArrayBuffer>,
        ).getDirectURL()
      : null,
  );

  const [avatarProgress, setAvatarProgress] = useState(0);
  const [coverProgress, setCoverProgress] = useState(0);

  const avatarInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  function handleAvatarChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  function handleCoverChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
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
      let profileBytes: Uint8Array | null = profile.profileImageId
        ? (profile.profileImageId as Uint8Array)
        : null;
      let coverBytes: Uint8Array | null = profile.coverImageId
        ? (profile.coverImageId as Uint8Array)
        : null;

      if (avatarFile) {
        const bytes = new Uint8Array(await avatarFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((p) =>
          setAvatarProgress(p),
        );
        profileBytes = await blob.getBytes();
      }

      if (coverFile) {
        const bytes = new Uint8Array(await coverFile.arrayBuffer());
        const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((p) =>
          setCoverProgress(p),
        );
        coverBytes = await blob.getBytes();
      }

      await actor.updateProfile(
        username.trim(),
        bio.trim(),
        profileBytes,
        coverBytes,
      );
      onSaved();
      onClose();
    } catch {
      setError("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Sheet open onOpenChange={(open) => !open && onClose()}>
      <SheetContent
        side="right"
        className="w-full max-w-md bg-card border-border overflow-y-auto"
        data-ocid="profile.edit_modal"
      >
        <SheetHeader className="mb-5">
          <SheetTitle className="font-display text-lg">Edit Profile</SheetTitle>
        </SheetHeader>

        <div className="space-y-5">
          {/* Cover image */}
          <div>
            <p className="text-sm font-medium text-foreground mb-2">
              Cover Image
            </p>
            <button
              type="button"
              data-ocid="profile.cover_upload_button"
              onClick={() => coverInputRef.current?.click()}
              className="relative w-full h-28 rounded-xl overflow-hidden group cursor-pointer"
              aria-label="Upload cover image"
            >
              {coverPreview ? (
                <img
                  src={coverPreview}
                  alt="Cover preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-primary via-secondary/70 to-primary/60" />
              )}
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-smooth">
                <ImagePlus className="w-6 h-6 text-white" />
              </div>
            </button>
            {saving && coverProgress > 0 && coverProgress < 100 && (
              <div className="w-full bg-white/10 rounded-full h-1 mt-1 overflow-hidden">
                <div
                  className="h-full bg-secondary transition-all"
                  style={{ width: `${coverProgress}%` }}
                />
              </div>
            )}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleCoverChange}
              data-ocid="profile.cover_input"
            />
          </div>

          {/* Avatar */}
          <div>
            <p className="text-sm font-medium text-foreground mb-2">
              Profile Photo
            </p>
            <button
              type="button"
              data-ocid="profile.avatar_upload_button"
              onClick={() => avatarInputRef.current?.click()}
              className="relative group inline-block"
              aria-label="Upload profile photo"
            >
              <HypeAvatar
                src={avatarPreview ?? undefined}
                name={username || "?"}
                size="xl"
                ring
                className="w-20 h-20"
              />
              <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <Camera className="w-3 h-3 text-white" />
              </div>
            </button>
            {saving && avatarProgress > 0 && avatarProgress < 100 && (
              <div className="w-full bg-white/10 rounded-full h-1 mt-2 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${avatarProgress}%` }}
                />
              </div>
            )}
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
              data-ocid="profile.avatar_input"
            />
          </div>

          {/* Username */}
          <div>
            <label
              className="block text-sm font-medium text-foreground mb-1"
              htmlFor="edit-username"
            >
              Username
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                @
              </span>
              <input
                id="edit-username"
                data-ocid="profile.username_input"
                className="w-full pl-7 pr-3 py-2 bg-white/5 border border-white/10 rounded-xl text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ""))
                }
                maxLength={32}
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <label
              className="block text-sm font-medium text-foreground mb-1"
              htmlFor="edit-bio"
            >
              Bio
            </label>
            <textarea
              id="edit-bio"
              data-ocid="profile.bio_textarea"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/60 transition-smooth resize-none"
              placeholder="Tell the world about yourself..."
              rows={4}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              maxLength={160}
            />
            <p className="text-xs text-muted-foreground text-right">
              {bio.length}/160
            </p>
          </div>

          {error && (
            <p
              data-ocid="profile.edit_error_state"
              className="text-sm text-destructive"
            >
              {error}
            </p>
          )}
        </div>

        <SheetFooter className="mt-6 flex flex-col gap-2">
          <HypeButton
            variant="primary"
            size="md"
            onClick={handleSave}
            isLoading={saving}
            data-ocid="profile.edit_save_button"
            className="w-full"
          >
            Save Changes
          </HypeButton>
          <HypeButton
            variant="ghost"
            size="md"
            onClick={onClose}
            data-ocid="profile.edit_cancel_button"
            className="w-full"
          >
            Cancel
          </HypeButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
