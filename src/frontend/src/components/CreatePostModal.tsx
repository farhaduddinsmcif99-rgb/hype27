import { HypeAvatar } from "@/components/HypeAvatar";
// CreatePostModal — sheet-based compose UI with text, image upload, char counter
import { HypeButton } from "@/components/HypeButton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/use-auth";
import { useCreatePost, useEditPost } from "@/hooks/use-feed";
import { cn } from "@/lib/utils";
import type { Post } from "@/types";
import { ExternalBlob } from "@caffeineai/object-storage";
import { ImageIcon, Loader2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const MAX_CHARS = 500;
const MAX_IMAGES = 4;

interface UploadedImage {
  file: File;
  preview: string;
  bytes: Uint8Array | null;
  uploading: boolean;
}

interface CreatePostModalProps {
  open: boolean;
  onClose: () => void;
  editPost?: Post | null; // if set, opens in edit mode
}

export function CreatePostModal({
  open,
  onClose,
  editPost,
}: CreatePostModalProps) {
  const { profile } = useAuth();
  const createPost = useCreatePost();
  const editPostMutation = useEditPost();

  const [text, setText] = useState("");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Populate fields when editing
  useEffect(() => {
    if (open && editPost) {
      setText(editPost.text);
      // Reconstruct preview URLs from existing image bytes
      const existing: UploadedImage[] = editPost.imageIds.map((id, i) => {
        const blob = ExternalBlob.fromBytes(id as Uint8Array<ArrayBuffer>);
        return {
          file: new File([], `image-${i}`),
          preview: blob.getDirectURL(),
          bytes: id,
          uploading: false,
        };
      });
      setImages(existing);
    } else if (open) {
      setText("");
      setImages([]);
    }
  }, [open, editPost]);

  // Auto-resize textarea
  // biome-ignore lint/correctness/useExhaustiveDependencies: text dependency is intentional for auto-resize
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [text]);

  async function handleImageSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const remaining = MAX_IMAGES - images.length;
    const selected = files.slice(0, remaining);

    const newImages: UploadedImage[] = selected.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      bytes: null,
      uploading: true,
    }));
    setImages((prev) => [...prev, ...newImages]);

    // Upload each image
    for (const img of newImages) {
      try {
        const bytes = new Uint8Array(await img.file.arrayBuffer());
        const uploaded = ExternalBlob.fromBytes(bytes);
        const finalBytes = await uploaded.getBytes();
        setImages((prev) =>
          prev.map((p) =>
            p.preview === img.preview
              ? { ...p, bytes: finalBytes, uploading: false }
              : p,
          ),
        );
      } catch {
        toast.error(`Failed to upload ${img.file.name}`);
        setImages((prev) => prev.filter((p) => p.preview !== img.preview));
      }
    }

    // Reset file input
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeImage(index: number) {
    setImages((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  }

  const isUploading = images.some((i) => i.uploading);
  const canSubmit =
    text.trim().length > 0 && text.length <= MAX_CHARS && !isUploading;
  const charsLeft = MAX_CHARS - text.length;

  function handleSubmit() {
    if (!canSubmit) return;
    const imageIds = images
      .filter((i) => i.bytes !== null)
      .map((i) => i.bytes!);

    if (editPost) {
      editPostMutation.mutate(
        { postId: editPost.id, newText: text.trim(), newImageIds: imageIds },
        {
          onSuccess: () => {
            toast.success("Post updated!");
            onClose();
          },
          onError: () => toast.error("Failed to update post"),
        },
      );
    } else {
      createPost.mutate(
        { text: text.trim(), imageIds },
        {
          onSuccess: () => {
            toast.success("Post created!");
            onClose();
          },
          onError: () => toast.error("Failed to create post"),
        },
      );
    }
  }

  const isPending = createPost.isPending || editPostMutation.isPending;

  const renderedImagePreviews = images.map((img, i) => (
    <div
      // biome-ignore lint/suspicious/noArrayIndexKey: images have no stable id
      key={i}
      className="relative group rounded-xl overflow-hidden"
    >
      {img.uploading ? (
        <div className="w-full h-32 bg-white/5 flex items-center justify-center rounded-xl">
          <Loader2 className="w-5 h-5 animate-spin text-primary" />
        </div>
      ) : (
        <img
          src={img.preview}
          alt={`Upload preview ${i + 1}`}
          className="w-full h-32 object-cover"
        />
      )}
      <button
        type="button"
        onClick={() => removeImage(i)}
        data-ocid={`create_post.remove_image.${i + 1}`}
        aria-label="Remove image"
        className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-fast"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  ));

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent
        side="bottom"
        className="glass border-t border-white/10 rounded-t-2xl max-h-[90vh] overflow-y-auto"
        data-ocid="create_post.dialog"
      >
        <SheetHeader className="pb-4 border-b border-white/8">
          <SheetTitle className="text-foreground">
            {editPost ? "Edit Post" : "Create Post"}
          </SheetTitle>
        </SheetHeader>

        <div className="pt-4 space-y-4">
          {/* Author row */}
          <div className="flex gap-3">
            <HypeAvatar name={profile?.username ?? "Me"} size="md" ring />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground">
                @{profile?.username ?? "you"}
              </p>
              <p className="text-xs text-muted-foreground">Posting publicly</p>
            </div>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What's on your mind? Use @username to mention someone…"
            data-ocid="create_post.textarea"
            className="w-full min-h-[100px] bg-transparent border-none outline-none resize-none text-foreground text-base placeholder:text-muted-foreground leading-relaxed"
            maxLength={MAX_CHARS + 50}
          />

          {/* Image previews */}
          {images.length > 0 && (
            <div
              className={cn(
                "grid gap-2",
                images.length === 1 ? "grid-cols-1" : "grid-cols-2",
              )}
            >
              {renderedImagePreviews}
            </div>
          )}

          {/* Toolbar row */}
          <div className="flex items-center justify-between pt-2 border-t border-white/8">
            <div className="flex items-center gap-2">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={handleImageSelect}
                disabled={images.length >= MAX_IMAGES}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={images.length >= MAX_IMAGES}
                data-ocid="create_post.upload_button"
                aria-label="Add images"
                className="p-2 rounded-xl text-primary hover:bg-primary/10 disabled:opacity-40 transition-fast"
              >
                <ImageIcon className="w-5 h-5" />
              </button>
              {images.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  {images.length}/{MAX_IMAGES} images
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {/* Char counter */}
              <span
                className={cn(
                  "text-xs font-mono tabular-nums",
                  charsLeft < 50
                    ? charsLeft < 0
                      ? "text-destructive"
                      : "text-yellow-400"
                    : "text-muted-foreground",
                )}
              >
                {charsLeft}
              </span>

              <HypeButton
                variant="secondary"
                size="sm"
                onClick={onClose}
                data-ocid="create_post.cancel_button"
              >
                Cancel
              </HypeButton>

              <HypeButton
                variant="primary"
                size="sm"
                onClick={handleSubmit}
                disabled={!canSubmit}
                isLoading={isPending}
                data-ocid="create_post.submit_button"
              >
                {editPost ? "Save changes" : "Post"}
              </HypeButton>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
